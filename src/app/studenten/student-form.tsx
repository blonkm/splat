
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
  naam: z.string().min(2, { message: "Naam moet minimaal 2 karakters lang zijn." }),
  email: z.string().email({ message: "Voer een geldig e-mailadres in." }),
  klas: z.string().min(1, { message: "Klas is verplicht." }),
});

type StudentFormValues = z.infer<typeof studentSchema>;

interface StudentFormProps {
  onSubmit: (data: Omit<Student, 'id'>) => void;
  onCancel: () => void;
  defaultValues?: Partial<StudentFormValues>;
}

export function StudentForm({ onSubmit, onCancel, defaultValues }: StudentFormProps) {
  const form = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      naam: '',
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
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="naam"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Volledige Naam</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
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
        <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={onCancel}>
                Annuleren
            </Button>
            <Button type="submit">Student Opslaan</Button>
        </div>
      </form>
    </Form>
  )
}
