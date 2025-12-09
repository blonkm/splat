
'use client';

import { useState, useEffect } from 'react';
import { useUser, useFirestore } from '@/firebase';
import { Beoordeling } from '@/lib/types';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function TestBeoordelingenPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const [studentId, setStudentId] = useState('Z7S8Ef96euSiGHRGxcrE'); // Default for convenience
  const [beoordelingen, setBeoordelingen] = useState<Beoordeling[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!firestore || !user || !studentId) {
      setBeoordelingen(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setBeoordelingen(null);

    const beoordelingenRef = collection(firestore, `studenten/${studentId}/beoordelingen`);
    const q = query(beoordelingenRef);

    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Beoordeling));
        setBeoordelingen(data);
        setIsLoading(false);
      },
      (err) => {
        console.error("Test Pagina Fout:", err);
        setError(`Fout bij ophalen van data: ${err.message}. Controleer de security rules en het student ID.`);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [firestore, user, studentId]);

  if (isUserLoading) {
    return <p>Authenticatie checken...</p>;
  }

  if (!user) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-96 text-center text-muted-foreground p-6">
          <div>
            <p className="mt-4">U moet ingelogd zijn om deze test uit te voeren.</p>
            <Button asChild variant="link">
              <Link href="/login">Ga naar de login pagina</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Debug Pagina: Beoordelingen Ophalen</CardTitle>
          <CardDescription>
            Deze pagina haalt de onbewerkte beoordelingsdata op voor een specifieke student om te controleren of de data correct uit Firestore komt.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="student-id">Student ID</Label>
            <Input 
              id="student-id" 
              value={studentId} 
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="Voer een student ID in"
            />
          </div>

          <div>
            <h3 className="font-semibold mb-2">Resultaat:</h3>
            {isLoading && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader className="h-4 w-4 animate-spin" />
                <span>Data wordt geladen...</span>
              </div>
            )}
            {error && (
              <div className="flex items-center gap-2 text-destructive">
                <AlertCircle className="h-4 w-4" />
                <span>{error}</span>
              </div>
            )}
            {beoordelingen !== null && !isLoading && (
              <pre className="p-4 bg-secondary rounded-md text-sm overflow-auto max-h-[600px]">
                <code>
                  {`Aantal documenten gevonden: ${beoordelingen.length}\n\n`}
                  {JSON.stringify(beoordelingen, null, 2)}
                </code>
              </pre>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
