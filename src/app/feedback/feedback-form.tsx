
'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { FeedbackItem, FeedbackType } from '@/lib/types';


const feedbackSchema = z.object({
  title: z.string().min(5, { message: "Titel moet minimaal 5 karakters lang zijn." }),
  description: z.string().min(10, { message: "Beschrijving moet minimaal 10 karakters lang zijn." }),
  type: z.enum(['feature', 'bug', 'idea']),
});

type FeedbackFormValues = z.infer<typeof feedbackSchema>;

interface FeedbackFormProps {
  onSubmit: (data: Omit<FeedbackItem, 'id' | 'createdAt' | 'comments' | 'authorId' | 'votes' | 'status'>) => void;
  onCancel: () => void;
  defaultValues?: Partial<FeedbackFormValues>;
}

export default function FeedbackForm({ onSubmit, onCancel, defaultValues }: FeedbackFormProps) {
  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      title: '',
      description: '',
      type: 'idea',
      ...defaultValues
    },
  });

  const handleSubmit = (data: FeedbackFormValues) => {
    onSubmit({ ...data, status: 'open' });
    form.reset();
  };
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Titel</FormLabel>
              <FormControl>
                <Input placeholder="Geef je verzoek een korte, duidelijke titel" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Beschrijving</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Beschrijf je idee, feature-verzoek of bug zo gedetailleerd mogelijk."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Type Verzoek</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Selecteer het type verzoek" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="idea">Idee</SelectItem>
                        <SelectItem value="feature">Feature Request</SelectItem>
                        <SelectItem value="bug">Bug Report</SelectItem>
                    </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={onCancel}>
                Annuleren
            </Button>
            <Button type="submit">Verzoek Indienen</Button>
        </div>
      </form>
    </Form>
  )
}
