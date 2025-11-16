'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ArrowUp,
  MessageSquare,
  PlusCircle,
  CheckCircle,
  Lightbulb,
  Bug,
  Wrench,
  XCircle,
  FileWarning,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { FeedbackItem, FeedbackStatus, FeedbackType } from '@/lib/types';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import FeedbackForm from './feedback-form';
import { formatDistanceToNow } from 'date-fns';
import { nl } from 'date-fns/locale';
import { collection, doc } from 'firebase/firestore';
import { addDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import { useActiveUser } from '@/context/active-user-context';
import Link from 'next/link';

const statusConfig: Record<
  FeedbackStatus,
  { label: string; icon: React.ElementType; color: string }
> = {
  open: { label: 'Open', icon: Lightbulb, color: 'bg-blue-500' },
  'in-progress': { label: 'In Behandeling', icon: Wrench, color: 'bg-yellow-500' },
  done: { label: 'Afgerond', icon: CheckCircle, color: 'bg-green-500' },
  'wont-do': { label: 'Niet Uitvoeren', icon: XCircle, color: 'bg-red-500' },
};

const typeConfig: Record<
  FeedbackType,
  { label: string; icon: React.ElementType }
> = {
  feature: { label: 'Feature', icon: Wrench },
  bug: { label: 'Bug', icon: Bug },
  idea: { label: 'Idee', icon: Lightbulb },
};

export default function FeedbackPage() {
  const { user } = useUser();
  const { activeBeoordelaar } = useActiveUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const feedbackQuery = useMemoFirebase(() => firestore ? collection(firestore, 'feedback') : null, [firestore]);
  const { data: feedbackItems, isLoading: isFeedbackLoading } = useCollection<FeedbackItem>(feedbackQuery);

  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleVote = (id: string, currentVotes: number) => {
    if (!firestore) return;
    const feedbackRef = doc(firestore, 'feedback', id);
    updateDocumentNonBlocking(feedbackRef, { votes: currentVotes + 1 });
  };
  
  const handleAddFeedback = (newFeedback: Omit<FeedbackItem, 'id' | 'createdAt' | 'comments' | 'authorId' | 'votes'>) => {
    if (!user || !activeBeoordelaar || !firestore) return;
    const feedbackCollection = collection(firestore, 'feedback');
    const newItem: Omit<FeedbackItem, 'id'> = {
      ...newFeedback,
      authorId: activeBeoordelaar.id,
      createdAt: new Date().toISOString(),
      comments: [],
      votes: 1,
    };
    addDocumentNonBlocking(feedbackCollection, newItem);
    setIsFormOpen(false);
    toast({
      title: "Feedback Ontvangen",
      description: "Bedankt voor je verzoek! Het is opgeslagen in de database.",
    });
  }

  const sortedFeedback = feedbackItems ? [...feedbackItems].sort((a, b) => b.votes - a.votes) : [];

  if (!user || !activeBeoordelaar) {
    return (
       <Card>
        <CardContent className="flex items-center justify-center h-96 text-center text-muted-foreground p-6">
            <div>
                <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-4">Selecteer een gebruiker om de feedback te bekijken of te geven.</p>
                 <Button asChild variant="link">
                    <Link href="/login">Ga naar de login pagina</Link>
                </Button>
            </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold md:text-2xl font-headline">Feedback & Feature Requests</h1>
          <p className="text-muted-foreground">
            Stem op bestaande ideeën of dien een nieuw verzoek in.
          </p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Nieuw Verzoek Indienen
        </Button>
      </div>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Nieuw Feedbackverzoek</DialogTitle>
            <DialogDescription>
              Deel je idee, feature request of bug report met het team.
            </DialogDescription>
          </DialogHeader>
          <FeedbackForm onSubmit={handleAddFeedback} onCancel={() => setIsFormOpen(false)}/>
        </DialogContent>
      </Dialog>


      <div className="space-y-4">
        {isFeedbackLoading && <p>Feedback wordt geladen...</p>}
        {!isFeedbackLoading && sortedFeedback.map((item) => {
          const TypeIcon = typeConfig[item.type].icon;
          const StatusIcon = statusConfig[item.status].icon;
          
          return (
            <Card key={item.id} className="flex flex-col sm:flex-row">
              <div className="flex flex-col items-center justify-center p-4 sm:p-6 bg-secondary/50 sm:border-r">
                <Button variant="ghost" className="h-auto p-1" onClick={() => handleVote(item.id, item.votes)}>
                    <ArrowUp className="h-5 w-5" />
                </Button>
                <span className="text-xl font-bold font-headline">{item.votes}</span>
                <span className="text-xs text-muted-foreground">stemmen</span>
              </div>
              <div className="flex-1">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                     <div className="flex items-center gap-2">
                        <Badge variant="outline" className="flex items-center gap-1.5">
                            <TypeIcon className="h-3.5 w-3.5" />
                            {typeConfig[item.type].label}
                        </Badge>
                        <Badge className="flex items-center gap-1.5" style={{ backgroundColor: statusConfig[item.status].color }}>
                           <StatusIcon className="h-3.5 w-3.5" />
                            {statusConfig[item.status].label}
                        </Badge>
                     </div>
                  </div>
                   <CardDescription>
                    Ingediend door {item.authorId} - {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true, locale: nl })}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
                <CardFooter>
                    <Button variant="link" className="p-0 h-auto text-muted-foreground">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        {item.comments.length} Reacties
                    </Button>
                </CardFooter>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
