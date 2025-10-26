
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useFirebaseApp, useUser, useFirestore } from '@/firebase';
import { CheckCircle2, AlertCircle, Loader, ServerCog } from 'lucide-react';
import { collection, doc, setDoc, deleteDoc, getDoc } from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';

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
  return <AlertCircle className="h-5 w-5 text-destructive" />;
};

export default function StatusPage() {
  const [results, setResults] = useState<Record<string, CheckResult>>({
    frontend: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    firebaseInit: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    authStatus: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    firestoreRead: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    firestoreWrite: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
  });

  const app = useFirebaseApp();
  const { isUserLoading, user } = useUser();
  const firestore = useFirestore();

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

    // Check 3: Firebase Authentication
    // We wachten tot de user loading state voorbij is
  }, [app]);

  useEffect(() => {
    if (!isUserLoading) {
      setResults(prev => ({ ...prev, authStatus: { status: 'success', message: user ? `Authenticatie status OK, ingelogd als ${user.uid.substring(0,10)}...` : 'Authenticatie status OK, gebruiker is niet ingelogd.' } }));
    }
  }, [isUserLoading, user])

  useEffect(() => {
    if(!firestore) return;

    // Check 4: Firestore Read
    const checkRead = async () => {
        try {
            // We proberen een bekende collectie te lezen die publiek zou moeten zijn
            const kerntakenRef = collection(firestore, 'kerntaken');
            // We gebruiken een getDoc op een niet-bestaand document om een 'list' operatie te vermijden maar wel de path security te testen.
            // Een alternatief is een query met limit(1), maar dit is een lichtere check.
            const docRef = doc(kerntakenRef, 'test-read-document');
            await getDoc(docRef); // We verwachten geen data, we checken alleen of de actie is toegestaan.
            setResults(prev => ({...prev, firestoreRead: { status: 'success', message: 'Leesrechten voor publieke data lijken correct.' }}));
        } catch (error: any) {
            setResults(prev => ({...prev, firestoreRead: { status: 'error', message: `Lezen van database mislukt. Controleer security rules voor 'kerntaken'. Fout: ${error.message}` }}));
        }
    }

    // Check 5: Firestore Write
    const checkWrite = async () => {
        const checkId = uuidv4();
        const checkRef = doc(firestore, 'status-check', checkId);
        try {
            // Schrijf een test document
            await setDoc(checkRef, { timestamp: new Date().toISOString(), status: 'test' });
            // Lees het test document terug om te verifieren
            const docSnap = await getDoc(checkRef);
            if (!docSnap.exists()) throw new Error('Verificatie mislukt, geschreven document niet gevonden.');
            // Verwijder het test document
            await deleteDoc(checkRef);
            setResults(prev => ({...prev, firestoreWrite: { status: 'success', message: 'Schrijfrechten (aanmaken, lezen, verwijderen) zijn correct.' }}));
        } catch(error: any) {
            setResults(prev => ({...prev, firestoreWrite: { status: 'error', message: `Schrijven naar database mislukt. Controleer de security rules voor de collectie 'status-check'. Fout: ${error.message}` }}));
        }
    }
    
    checkRead();
    checkWrite();

  }, [firestore])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold md:text-2xl font-headline flex items-center gap-2">
            <ServerCog className="h-6 w-6"/>
            Applicatie Status
        </h1>
        <p className="text-muted-foreground">
          Een overzicht van de gezondheid van de belangrijkste systemen van de applicatie.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Systeem Controles</CardTitle>
          <CardDescription>
            Deze controles worden automatisch uitgevoerd om de status van de applicatie te verifiëren.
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
      
      <Card className="border-yellow-500/50 bg-yellow-500/5">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-700">
                <AlertCircle className="h-5 w-5" />
                Belangrijke Opmerking
            </CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-yellow-800/80">
                Deze pagina controleert de basisfunctionaliteit, maar is geen vervanging voor end-to-end testen. Een '404 niet gevonden' fout bij het navigeren kan bijvoorbeeld nog steeds optreden als er een probleem is met een specifieke link, zelfs als alle controles hier slagen. Gebruik dit als een eerste diagnostische tool. Voor de schrijftest is het noodzakelijk dat uw Firestore security rules schrijf-, lees- en verwijderrechten toestaan op het pad <strong>/status-check/{'{docId}'}</strong>.
            </p>
        </CardContent>
      </Card>

    </div>
  );
}
