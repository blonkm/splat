
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Student } from '@/lib/types';


const studentSchema = z.object({
  voornaam: z.string().min(2, { message: "Voornaam moet minimaal 2 karakters lang zijn." }),
  achternaam: z.string().min(2, { message: "Achternaam moet minimaal 2 karakters lang zijn." }),
  email: z.string().email({ message: "Voer een geldig e-mailadres in." }),
  klas: z.string().min(1, { message: "Klas is verplicht." }),
});

type StudentFormValues = Omit<Student, 'id' | 'naam'>;

interface StudentFormProps {
  onSubmit: (data: Omit<Student, 'id'>) => void;
  onCancel: () => void;
  defaultValues?: Partial<StudentFormValues>;
}

export function StudentForm({ onSubmit, onCancel, defaultValues }: StudentFormProps) {
  const form = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      voornaam: '',
      achternaam: '',
      email: '',
      klas: '',
      ...defaultValues
    },
  });

  const handleSubmit = (data: StudentFormValues) => {
    onSubmit(data);
    form.reset();
  };
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="voornaam"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Voornaam</FormLabel>
              <FormControl>
                <Input placeholder="John" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="achternaam"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Achternaam</FormLabel>
              <FormControl>
                <Input placeholder="Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>E-mailadres</FormLabel>
              <FormControl>
                <Input placeholder="student@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="klas"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Klas</FormLabel>
              <FormControl>
                <Input placeholder="T.2A" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="ghost" onClick={onCancel}>
                Annuleren
            </Button>
            <Button type="submit">Student Opslaan</Button>
        </div>
      </form>
    </Form>
  )
}
