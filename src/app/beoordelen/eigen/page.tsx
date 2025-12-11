import { Suspense } from 'react';
import BeoordelingForm from '../beoordeling-form';
import { Skeleton } from '@/components/ui/skeleton';
import { ExamenType } from '@/lib/types';

function BeoordelingFormSkeleton() {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-5 w-3/4" />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-2 space-y-4">
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
                <div className="sticky top-20">
                    <Skeleton className="h-64 w-full" />
                </div>
            </div>
        </div>
    )
}

// **--- FIX IS HERE ---**
interface PageProps {
  params: {}; 
  searchParams: {
    studentId?: string;
    werkprocesId?: string;
    examenType?: string;
    beoordelingId?: string;
  };
}
// **-------------------**

export default function EigenBeoordelenPage({ searchParams }: PageProps) {
  const studentId =
    typeof searchParams.studentId === 'string'
      ? searchParams.studentId
      : undefined;
  const werkprocesId =
    typeof searchParams.werkprocesId === 'string'
      ? searchParams.werkprocesId
      : undefined;
  const examenType =
    typeof searchParams.examenType === 'string'
      ? (searchParams.examenType as ExamenType)
      : undefined;
  const beoordelingId =
      typeof searchParams.beoordelingId === 'string'
      ? searchParams.beoordelingId
      : undefined;

  return (
    <Suspense fallback={<BeoordelingFormSkeleton />}>
      <BeoordelingForm
        modeParam='eigen'
        studentIdParam={studentId}
        werkprocesIdParam={werkprocesId}
        examenTypeParam={examenType}
        beoordelingIdParam={beoordelingId}
      />
    </Suspense>
  );
}