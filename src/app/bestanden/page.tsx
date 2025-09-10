
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Upload, FileText, FileWarning } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/use-auth';
import { mockFormulieren } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export default function BestandenPage() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            setSelectedFile(event.target.files[0]);
        }
    };
    
    const handleDownload = (url: string, filename: string) => {
        // This is a mock download. In a real app, you'd fetch from a URL.
        const blob = new Blob(["This is a mock PDF file."], { type: 'application/pdf' });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    };

    const handleUpload = () => {
        if (!selectedFile) {
            toast({
                variant: 'destructive',
                title: 'Geen bestand geselecteerd',
                description: 'Selecteer een bestand om te uploaden.',
            });
            return;
        }
        // Mock upload logic
        toast({
            title: 'Upload Succesvol',
            description: `Bestand "${selectedFile.name}" is geüpload.`,
        });
        setSelectedFile(null);
        // Here you would typically handle the file upload to a server
    };
    
    if (!user) {
        return (
           <Card>
            <CardContent className="flex items-center justify-center h-96 text-center text-muted-foreground p-6">
                <div>
                    <FileWarning className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="mt-4">Log in om de bestanden te bekijken.</p>
                </div>
            </CardContent>
          </Card>
        )
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-lg font-semibold md:text-2xl font-headline">Bestanden</h1>
                <p className="text-muted-foreground">
                    Download formulieren of beheer de beschikbare bestanden.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Beschikbare Formulieren</CardTitle>
                    <CardDescription>Download de benodigde PDF-formulieren voor de beoordelingen.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    {mockFormulieren.map(formulier => (
                        <div key={formulier.id} className="flex items-center justify-between p-3 rounded-md border bg-secondary/30">
                            <div className="flex items-center gap-3">
                                <FileText className="h-5 w-5 text-primary" />
                                <span className="font-medium">{formulier.naam}</span>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => handleDownload(formulier.url, `${formulier.naam}.pdf`)}>
                                <Download className="mr-2 h-4 w-4" />
                                Download
                            </Button>
                        </div>
                    ))}
                </CardContent>
                <CardFooter>
                    <p className="text-xs text-muted-foreground">Totaal {mockFormulieren.length} formulieren beschikbaar.</p>
                </CardFooter>
            </Card>

            {user.rol === 'examenfunctionaris' && (
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Bestand Uploaden</CardTitle>
                        <CardDescription>Voeg een nieuw formulier toe of vervang een bestaand bestand.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid w-full max-w-sm items-center gap-1.5">
                            <Label htmlFor="file-upload">Selecteer PDF</Label>
                            <Input id="file-upload" type="file" accept=".pdf" onChange={handleFileChange} />
                        </div>
                         {selectedFile && (
                            <p className="text-sm text-muted-foreground">Geselecteerd: {selectedFile.name}</p>
                        )}
                    </CardContent>
                    <CardFooter>
                         <Button onClick={handleUpload} disabled={!selectedFile}>
                            <Upload className="mr-2 h-4 w-4" />
                            Upload Bestand
                        </Button>
                    </CardFooter>
                </Card>
            )}
        </div>
    );
}
