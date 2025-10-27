
'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { User, Shield, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { UserRecord } from 'firebase-admin/auth';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type UserWithRole = UserRecord & {
  role?: string;
};

function UserRowSkeleton() {
    return (
        <TableRow>
            <TableCell><Skeleton className="h-5 w-48" /></TableCell>
            <TableCell><Skeleton className="h-5 w-16" /></TableCell>
            <TableCell className="w-[180px]"><Skeleton className="h-10 w-full" /></TableCell>
        </TableRow>
    )
}

export default function GebruikersPage() {
  const [users, setUsers] = useState<UserWithRole[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchUsers = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/users');
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Kon gebruikers niet laden.');
      }
      
      const usersWithRoles = (data as UserRecord[]).map(u => ({
          ...u,
          role: u.customClaims?.role as string || 'docent'
      }));

      setUsers(usersWithRoles);

    } catch (err: any) {
      setError(err.message);
      toast({
        variant: 'destructive',
        title: 'Fout bij laden van gebruikers',
        description: err.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (uid: string, newRole: string) => {
    try {
        const response = await fetch(`/api/users/${uid}/role`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ role: newRole }),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Rol kon niet worden gewijzigd.');
        }
        
        // Update local state to reflect the change
        setUsers(users.map(u => u.uid === uid ? { ...u, role: newRole } : u));

        toast({
            title: 'Rol Bijgewerkt',
            description: `De rol voor de gebruiker is succesvol ingesteld op ${newRole}.`
        });

    } catch (err: any) {
        toast({
            variant: 'destructive',
            title: 'Fout bij bijwerken van rol',
            description: err.message,
        });
    }
  };
  
  const getRoleVariant = (role: string) => {
      switch (role) {
          case 'examenfunctionaris': return 'default';
          case 'docent': return 'secondary';
          default: return 'outline';
      }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Gebruikersbeheer</CardTitle>
          <CardDescription>
            Wijs rollen toe aan gebruikers in het systeem. De rol bepaalt welke acties een gebruiker mag uitvoeren.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Kon Gebruikers Niet Laden</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Gebruiker</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead className="w-[180px]">Actie: Rol Toewijzen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <>
                    <UserRowSkeleton />
                    <UserRowSkeleton />
                    <UserRowSkeleton />
                </>
              ) : (
                users.map((user) => (
                  <TableRow key={user.uid}>
                    <TableCell>
                      <div className="font-medium">{user.displayName || user.email}</div>
                      <div className="text-xs text-muted-foreground">{user.email}</div>
                      <div className="text-xs text-muted-foreground truncate">UID: {user.uid}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getRoleVariant(user.role || 'docent')}>
                        {user.role || 'docent'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={user.role}
                        onValueChange={(newRole) => handleRoleChange(user.uid, newRole)}
                        disabled={user.email?.endsWith('@example.com')} // Disable for anonymous/placeholder users
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecteer rol" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="docent">Docent</SelectItem>
                          <SelectItem value="examenfunctionaris">Examenfunctionaris</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
