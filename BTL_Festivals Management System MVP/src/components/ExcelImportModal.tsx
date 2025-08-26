import React, { useState, useRef } from 'react';
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Upload, 
  FileSpreadsheet, 
  CheckCircle, 
  AlertTriangle,
  Download,
  Users,
  Package,
  MapPin
} from 'lucide-react';
import { ExcelUploadStatus, RateCard, Provider } from '../types';

interface ExcelImportModalProps {
  onImportComplete: (data: any) => void;
}

export default function ExcelImportModal({ onImportComplete }: ExcelImportModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<ExcelUploadStatus>({
    isUploading: false,
    progress: 0,
    success: false,
    importedCount: 0
  });
  const [activeTab, setActiveTab] = useState('products');
  const productsFileInputRef = useRef<HTMLInputElement>(null);
  const providersFileInputRef = useRef<HTMLInputElement>(null);
  const venuesFileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadStatus({
      isUploading: true,
      progress: 0,
      success: false,
      importedCount: 0
    });

    // Simulate file processing
    const progressInterval = setInterval(() => {
      setUploadStatus(prev => ({
        ...prev,
        progress: Math.min(prev.progress + 10, 90)
      }));
    }, 200);

    setTimeout(() => {
      clearInterval(progressInterval);
      
      // Mock successful import
      const mockImportData = generateMockImportData(type);
      
      setUploadStatus({
        isUploading: false,
        progress: 100,
        success: true,
        importedCount: mockImportData.length
      });

      onImportComplete({
        type,
        data: mockImportData,
        filename: file.name
      });
    }, 2000);
  };

  const generateMockImportData = (type: string) => {
    switch (type) {
      case 'products':
        return [
          { name: 'Moving Head LED', category: 'Audio/Video', unitPrice: 350000, markup: 25 },
          { name: 'Truss 3m', category: 'Escenografía', unitPrice: 85000, markup: 20 },
          { name: 'Mesa redonda 8pax', category: 'Venue', unitPrice: 45000, markup: 30 }
        ];
      case 'providers':
        return [
          { name: 'Pro Audio Colombia', category: 'Audio/Video', defaultMarkup: 22, rating: 4.8 },
          { name: 'Escenografías Integrales', category: 'Escenografía', defaultMarkup: 18, rating: 4.6 },
          { name: 'Catering Premium', category: 'Catering', defaultMarkup: 35, rating: 4.9 }
        ];
      case 'venues':
        return [
          { name: 'Hotel Tequendama - Salón Principal', capacity: 300, hourlyRate: 850000, markup: 15 },
          { name: 'Centro de Convenciones - Sala A', capacity: 150, hourlyRate: 650000, markup: 20 },
          { name: 'Club El Country - Terraza', capacity: 200, hourlyRate: 750000, markup: 25 }
        ];
      default:
        return [];
    }
  };

  const downloadTemplate = (type: string) => {
    // In a real application, this would download actual Excel templates
    const templates = {
      products: 'productos_template.xlsx',
      providers: 'proveedores_template.xlsx',
      venues: 'venues_template.xlsx'
    };
    
    // Mock download
    console.log(`Downloading template: ${templates[type as keyof typeof templates]}`);
  };

  const resetUpload = () => {
    setUploadStatus({
      isUploading: false,
      progress: 0,
      success: false,
      importedCount: 0
    });
    if (productsFileInputRef.current) {
      productsFileInputRef.current.value = '';
    }
    if (providersFileInputRef.current) {
      providersFileInputRef.current.value = '';
    }
    if (venuesFileInputRef.current) {
      venuesFileInputRef.current.value = '';
    }
  };

  const triggerFileInput = (type: string) => {
    switch (type) {
      case 'products':
        productsFileInputRef.current?.click();
        break;
      case 'providers':
        providersFileInputRef.current?.click();
        break;
      case 'venues':
        venuesFileInputRef.current?.click();
        break;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Upload className="h-4 w-4 mr-2" />
          Importar Tarifarios
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <FileSpreadsheet className="h-5 w-5" />
            <span>Importar Tarifarios desde Excel</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Instructions */}
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Los archivos Excel deben seguir el formato de plantilla específico para cada tipo de tarifario.
              Descarga las plantillas antes de subir tus datos.
            </AlertDescription>
          </Alert>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="products" className="flex items-center space-x-2">
                <Package className="h-4 w-4" />
                <span>Productos</span>
              </TabsTrigger>
              <TabsTrigger value="providers" className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>Proveedores</span>
              </TabsTrigger>
              <TabsTrigger value="venues" className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Venues</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="products">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Tarifario de Productos</span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => downloadTemplate('products')}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Descargar Plantilla
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      <p>Campos requeridos:</p>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Nombre del producto</li>
                        <li>Categoría</li>
                        <li>Precio unitario</li>
                        <li>Unidad de medida</li>
                        <li>Markup (%)</li>
                        <li>Proveedor (opcional)</li>
                      </ul>
                    </div>

                    <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
                      {uploadStatus.success && activeTab === 'products' ? (
                        <div className="space-y-4">
                          <CheckCircle className="h-12 w-12 text-success mx-auto" />
                          <div>
                            <h3 className="font-medium text-success">Importación Exitosa</h3>
                            <p className="text-sm text-muted-foreground">
                              {uploadStatus.importedCount} productos importados correctamente
                            </p>
                          </div>
                          <Button onClick={resetUpload} variant="outline" size="sm">
                            Importar otro archivo
                          </Button>
                        </div>
                      ) : uploadStatus.isUploading && activeTab === 'products' ? (
                        <div className="space-y-4">
                          <FileSpreadsheet className="h-12 w-12 text-muted-foreground mx-auto" />
                          <div>
                            <h3 className="font-medium">Procesando archivo...</h3>
                            <Progress value={uploadStatus.progress} className="mt-2" />
                            <p className="text-sm text-muted-foreground mt-2">
                              {uploadStatus.progress}% completado
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                          <div>
                            <h3 className="font-medium">Subir archivo de productos</h3>
                            <p className="text-sm text-muted-foreground">
                              Arrastra tu archivo Excel aquí o haz clic para seleccionar
                            </p>
                          </div>
                          <input
                            ref={productsFileInputRef}
                            type="file"
                            accept=".xlsx,.xls"
                            onChange={(e) => handleFileUpload(e, 'products')}
                            className="hidden"
                          />
                          <Button onClick={() => triggerFileInput('products')}>
                            Seleccionar archivo
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="providers">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Directorio de Proveedores</span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => downloadTemplate('providers')}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Descargar Plantilla
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      <p>Campos requeridos:</p>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Nombre del proveedor</li>
                        <li>Categoría principal</li>
                        <li>Email de contacto</li>
                        <li>Teléfono</li>
                        <li>Markup por defecto (%)</li>
                        <li>Rating (1-5)</li>
                      </ul>
                    </div>

                    <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
                      {uploadStatus.success && activeTab === 'providers' ? (
                        <div className="space-y-4">
                          <CheckCircle className="h-12 w-12 text-success mx-auto" />
                          <div>
                            <h3 className="font-medium text-success">Importación Exitosa</h3>
                            <p className="text-sm text-muted-foreground">
                              {uploadStatus.importedCount} proveedores importados correctamente
                            </p>
                          </div>
                          <Button onClick={resetUpload} variant="outline" size="sm">
                            Importar otro archivo
                          </Button>
                        </div>
                      ) : uploadStatus.isUploading && activeTab === 'providers' ? (
                        <div className="space-y-4">
                          <FileSpreadsheet className="h-12 w-12 text-muted-foreground mx-auto" />
                          <div>
                            <h3 className="font-medium">Procesando archivo...</h3>
                            <Progress value={uploadStatus.progress} className="mt-2" />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                          <div>
                            <h3 className="font-medium">Subir directorio de proveedores</h3>
                            <p className="text-sm text-muted-foreground">
                              Formato Excel con información de contacto y markup
                            </p>
                          </div>
                          <input
                            ref={providersFileInputRef}
                            type="file"
                            accept=".xlsx,.xls"
                            onChange={(e) => handleFileUpload(e, 'providers')}
                            className="hidden"
                          />
                          <Button onClick={() => triggerFileInput('providers')}>
                            Seleccionar archivo
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="venues">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Catálogo de Venues</span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => downloadTemplate('venues')}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Descargar Plantilla
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      <p>Campos requeridos:</p>
                      <ul className="list-disc list-inside mt-2 space-y-1">
                        <li>Nombre del venue</li>
                        <li>Ubicación/Ciudad</li>
                        <li>Capacidad</li>
                        <li>Tarifa por hora</li>
                        <li>Markup (%)</li>
                        <li>Servicios incluidos</li>
                      </ul>
                    </div>

                    <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
                      {uploadStatus.success && activeTab === 'venues' ? (
                        <div className="space-y-4">
                          <CheckCircle className="h-12 w-12 text-success mx-auto" />
                          <div>
                            <h3 className="font-medium text-success">Importación Exitosa</h3>
                            <p className="text-sm text-muted-foreground">
                              {uploadStatus.importedCount} venues importados correctamente
                            </p>
                          </div>
                          <Button onClick={resetUpload} variant="outline" size="sm">
                            Importar otro archivo
                          </Button>
                        </div>
                      ) : uploadStatus.isUploading && activeTab === 'venues' ? (
                        <div className="space-y-4">
                          <FileSpreadsheet className="h-12 w-12 text-muted-foreground mx-auto" />
                          <div>
                            <h3 className="font-medium">Procesando archivo...</h3>
                            <Progress value={uploadStatus.progress} className="mt-2" />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                          <div>
                            <h3 className="font-medium">Subir catálogo de venues</h3>
                            <p className="text-sm text-muted-foreground">
                              Información de espacios disponibles con precios
                            </p>
                          </div>
                          <input
                            ref={venuesFileInputRef}
                            type="file"
                            accept=".xlsx,.xls"
                            onChange={(e) => handleFileUpload(e, 'venues')}
                            className="hidden"
                          />
                          <Button onClick={() => triggerFileInput('venues')}>
                            Seleccionar archivo
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}