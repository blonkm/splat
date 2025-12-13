
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useFirebaseApp, useUser, useFirestore } from '@/firebase';
import { CheckCircle2, AlertCircle, Loader, ServerCog, DatabaseZap } from 'lucide-react';
import { collection, doc, setDoc, deleteDoc, getDoc, getDocs, writeBatch } from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { Beoordeling, Student } from '@/lib/types';

type CheckStatus = 'pending' | 'success' | 'error';
type CheckResult = {
  status: CheckStatus;
  message: string;
};

const StatusIndicator = ({ status }: { status: CheckStatus }) => {
  if (status === 'pending') {
    return <Loader className="h-5 w-5 animate-spin text-muted-foreground" />;
  }
  if (status === 'success') {
    return <CheckCircle2 className="h-5 w-5 text-green-600" />;
  }
  if (status === 'error') {
    return <AlertCircle className="h-5 w-5 text-destructive" />;
  }
  return null;
};

export default function StatusPage() {
  const [results, setResults] = useState<Record<string, CheckResult>>({
    frontend: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    firebaseInit: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    authStatus: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    firestoreRead: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    firestoreWrite: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    serviceAccount: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
  });
  const [isMigrating, setIsMigrating] = useState(false);

  const app = useFirebaseApp();
  const { isUserLoading, user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();


  const handleDataMigration = async () => {
    if (!firestore) {
        toast({ variant: 'destructive', title: 'Fout', description: 'Firestore is niet beschikbaar.'});
        return;
    }
    setIsMigrating(true);
    let studentenCount = 0;
    let beoordelingenUpdated = 0;

    try {
        const studentenSnapshot = await getDocs(collection(firestore, 'studenten'));
        studentenCount = studentenSnapshot.size;

        const batch = writeBatch(firestore);
        
        const allBeoordelingenPromises = studentenSnapshot.docs.map(studentDoc => 
            getDocs(collection(firestore, `studenten/${studentDoc.id}/beoordelingen`))
        );
        const allBeoordelingenSnapshots = await Promise.all(allBeoordelingenPromises);

        allBeoordelingenSnapshots.forEach(beoordelingenSnapshot => {
            beoordelingenSnapshot.forEach(beoordelingDoc => {
                const data = beoordelingDoc.data() as any; // Use any to check for old values
                const update: Partial<Beoordeling> = {};

                // FIX: Check for old 'eigen' value and convert to 'individueel'
                if (data.type === 'eigen') {
                    update.type = 'individueel';
                }

                // Add type if missing, default to 'individueel'
                if (!data.type && !update.type) {
                    update.type = 'individueel';
                }
                
                // Add status if missing
                if (!data.status) {
                    const finalType = update.type || data.type;
                    update.status = finalType === 'gezamenlijk' ? 'definitief' : 'concept';
                }

                if (Object.keys(update).length > 0) {
                    batch.update(beoordelingDoc.ref, update);
                    beoordelingenUpdated++;
                }
            });
        });

        if (beoordelingenUpdated > 0) {
            await batch.commit();
        }

        toast({
            title: 'Datamigratie Succesvol',
            description: `Script voltooid. ${studentenCount} studenten gecontroleerd, ${beoordelingenUpdated} beoordelingen bijgewerkt.`,
        });
    } catch (error: any) {
        console.error('Fout tijdens datamigratie:', error);
        toast({
            variant: 'destructive',
            title: 'Migratie Mislukt',
            description: `Er is een fout opgetreden: ${error.message}`,
        });
    } finally {
        setIsMigrating(false);
    }
  };


  useEffect(() => {
    // Check 1: Frontend Rendering
    setResults(prev => ({ ...prev, frontend: { status: 'success', message: 'De applicatie-interface laadt correct.' } }));

    // Check 2: Firebase Initialization
    try {
      const appName = app.name;
      if (appName) {
        setResults(prev => ({ ...prev, firebaseInit: { status: 'success', message: `Firebase app [${appName}] is correct geïnitialiseerd.` } }));
      } else {
        throw new Error('Firebase app object heeft geen naam.');
      }
    } catch (error: any) {
      setResults(prev => ({ ...prev, firebaseInit: { status: 'error', message: `Firebase initialisatie mislukt: ${error.message}` } }));
    }

    // Check 6: Active Service Account
    const fetchServiceAccount = async () => {
      try {
        const response = await fetch('/api/service-account', { cache: 'no-store' });
        const data = await response.json();
        
        if (!response.ok) {
           const errorMessage = data.detail || data.error || 'Onbekende fout van metadata server.';
           throw new Error(errorMessage);
        }
        
        setResults(prev => ({ ...prev, serviceAccount: { status: 'success', message: `Actieve server-identiteit: ${data.email}` } }));

      } catch (error: any) {
        setResults(prev => ({ ...prev, serviceAccount: { status: 'error', message: `Kon service account niet ophalen: ${error.message}` } }));
      }
    };
    
    fetchServiceAccount();

  }, [app]);

  useEffect(() => {
    if (!isUserLoading) {
      setResults(prev => ({ ...prev, authStatus: { status: 'success', message: user ? `Authenticatie status OK, ingelogd als ${user.uid.substring(0,10)}...` : 'Authenticatie status OK, gebruiker is niet ingelogd.' } }));
    }
  }, [isUserLoading, user])

  useEffect(() => {
    if(!firestore) return;

    const checkRead = async () => {
        try {
            const kerntakenRef = collection(firestore, 'kerntaken');
            const docRef = doc(kerntakenRef, 'test-read-document');
            await getDoc(docRef);
            setResults(prev => ({...prev, firestoreRead: { status: 'success', message: 'Leesrechten voor publieke data lijken correct.' }}));
        } catch (error: any) {
            setResults(prev => ({...prev, firestoreRead: { status: 'error', message: `Lezen van database mislukt. Controleer security rules voor 'kerntaken'. Fout: ${error.message}` }}));
        }
    }

    const checkWrite = async () => {
        const checkId = uuidv4();
        const checkRef = doc(firestore, 'status-check', checkId);
        try {
            await setDoc(checkRef, { timestamp: new Date().toISOString(), status: 'test' });
            const docSnap = await getDoc(checkRef);
            if (!docSnap.exists()) throw new Error('Verificatie mislukt, geschreven document niet gevonden.');
            await deleteDoc(checkRef);
            setResults(prev => ({...prev, firestoreWrite: { status: 'success', message: 'Schrijfrechten (aanmaken, lezen, verwijderen) zijn correct.' }}));
        } catch(error: any) {
            setResults(prev => ({...prev, firestoreWrite: { status: 'error', message: `Schrijven naar database mislukt. Controleer de security rules voor de collectie 'status-check'. Fout: ${error.message}` }}));
        }
    }
    
    checkRead();
    checkWrite();

  }, [firestore]);


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold md:text-2xl font-headline flex items-center gap-2">
            <ServerCog className="h-6 w-6"/>
            Applicatie Status
        </h1>
        <p className="text-muted-foreground">
          Een overzicht van de gezondheid en permissies van de belangrijkste systemen.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Systeem Controles</CardTitle>
          <CardDescription>
            Deze controles verifiëren de basisfunctionaliteit van de applicatie.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {Object.entries(results).map(([key, check]) => (
              <li key={key} className="flex items-start gap-4 p-4 rounded-md border">
                <StatusIndicator status={check.status} />
                <div className="flex-1">
                  <h3 className="font-semibold capitalize">{key.replace(/([A-Z])/g, ' $1')}</h3>
                  <p className="text-sm text-muted-foreground">{check.message}</p>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      
        <Card className="border-blue-500/50 bg-blue-500/5">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2 text-blue-700">
                    <DatabaseZap className="h-6 w-6" />
                    Database Migratie
                </CardTitle>
                <CardDescription>
                    Repareer oude beoordelingsdocumenten in de database.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-blue-800/80 mb-4">
                    Deze actie doorloopt alle beoordelingen en voegt de velden `type` (standaard 'individueel') en `status` (standaard 'concept') toe als deze ontbreken. Het corrigeert ook beoordelingen waar het type incorrect als 'eigen' is opgeslagen. Deze actie kan veilig meerdere keren worden uitgevoerd.
                </p>
                <Button onClick={handleDataMigration} disabled={isMigrating || !user}>
                    {isMigrating ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <DatabaseZap className="mr-2 h-4 w-4" />}
                    {isMigrating ? 'Bezig met migreren...' : 'Start Datamigratie'}
                </Button>
            </CardContent>
             <CardFooter>
                <p className="text-xs text-muted-foreground">Voer deze actie uit als u problemen ondervindt met het weergeven van oudere beoordelingen.</p>
            </CardFooter>
        </Card>


      <Card className="border-yellow-500/50 bg-yellow-500/5">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-700">
                <AlertCircle className="h-5 w-5" />
                Opmerking over Server-side Identiteit
            </CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-yellow-800/80">
                De 'Service Account' controle laat zien welke identiteit de server-side code (API routes) gebruikt. Als dit uw persoonlijke e-mailadres is in plaats van een `...gserviceaccount.com`-adres, duidt dit op een configuratie van de ontwikkelomgeving. Functies die specifieke server-permissies vereisen (zoals gebruikersbeheer) werken dan mogelijk niet zoals verwacht.
            </p>
        </CardContent>
      </Card>

    </div>
  );
}

    

    