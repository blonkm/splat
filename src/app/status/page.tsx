'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useFirebaseApp, useUser, useFirestore } from '@/firebase';
import { CheckCircle2, AlertCircle, Loader, ServerCog, Fingerprint, KeyRound } from 'lucide-react';
import { collection, doc, setDoc, deleteDoc, getDoc } from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';
import { Button } from '@/components/ui/button';

type CheckStatus = 'pending' | 'success' | 'error' | 'idle';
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
  // idle
  return <KeyRound className="h-5 w-5 text-muted-foreground" />;
};

export default function StatusPage() {
  const [results, setResults] = useState<Record<string, CheckResult>>({
    frontend: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    firebaseInit: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    authStatus: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    firestoreRead: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    firestoreWrite: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    serviceAccount: { status: 'pending', message: 'Controle wordt uitgevoerd...' },
    authAdminTest: { status: 'idle', message: 'Klik op de knop om de test te starten.' },
  });

  const app = useFirebaseApp();
  const { isUserLoading, user } = useUser();
  const firestore = useFirestore();

  // --- Effect for initial, non-interactive checks ---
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


  // --- Function for the interactive test ---
  const runAuthAdminTest = async () => {
    if (!user) {
        setResults(prev => ({...prev, authAdminTest: { status: 'error', message: 'U moet ingelogd zijn om deze test uit te voeren.'}}));
        return;
    }
    setResults(prev => ({...prev, authAdminTest: { status: 'pending', message: 'Test wordt uitgevoerd...'}}));

    try {
        const response = await fetch('/api/test-auth', {
            headers: { 'x-user-uid': user.uid }
        });
        const data = await response.json();

        if (data.success) {
             setResults(prev => ({...prev, authAdminTest: { status: 'success', message: `Test geslaagd. De server kon de gegevens voor ${data.email} ophalen. Permissies lijken correct.`}}));
        } else {
            const errorMessage = data.isPermissionError 
                ? `Test MISLUKT. De server kreeg een 'permission denied' fout: ${data.error}`
                : `Test MISLUKT met een onverwachte fout: ${data.error}`;
             setResults(prev => ({...prev, authAdminTest: { status: 'error', message: errorMessage }}));
        }
    } catch (error: any) {
         setResults(prev => ({...prev, authAdminTest: { status: 'error', message: `Fout bij het aanroepen van de test API: ${error.message}`}}));
    }
  }

  const isTestRunning = results.authAdminTest.status === 'pending';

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
             <li className="flex items-start gap-4 p-4 rounded-md border bg-blue-500/5 border-blue-500/30">
                <StatusIndicator status={results.serviceAccount.status} />
                <div className="flex-1">
                  <h3 className="font-semibold capitalize text-blue-800 dark:text-blue-300">Server-side Identiteit</h3>
                  <p className="text-sm text-muted-foreground">{results.serviceAccount.message}</p>
                </div>
              </li>
              <li className="flex items-start gap-4 p-4 rounded-md border bg-orange-500/5 border-orange-500/30">
                <StatusIndicator status={results.authAdminTest.status} />
                <div className="flex-1">
                  <h3 className="font-semibold capitalize text-orange-800 dark:text-orange-300">Test: Authenticatiebeheer Permissies</h3>
                  <p className="text-sm text-muted-foreground">{results.authAdminTest.message}</p>
                   
                     <Button size="sm" variant="outline" onClick={runAuthAdminTest} className="mt-2" disabled={isUserLoading || isTestRunning}>
                        {isTestRunning ? "Bezig..." : (results.authAdminTest.status === 'idle' ? "Start Test" : "Test Opnieuw Uitvoeren")}
                    </Button>
                </div>
              </li>
            {Object.entries(results).filter(([key]) => !['serviceAccount', 'authAdminTest'].includes(key)).map(([key, check]) => (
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
                De 'Authenticatiebeheer Permissies' test is cruciaal. Als deze mislukt met een permissiefout, betekent dit dat het 'Server-side Identiteit' account (hierboven getoond) niet de **Firebase Authentication Admin** IAM-rol heeft in uw Google Cloud project.
            </p>
        </CardContent>
      </Card>

    </div>
  );
}
