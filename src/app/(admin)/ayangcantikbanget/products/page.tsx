import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { CreateProductModal } from '@/components/admin/create-product-modal'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default async function AdminProductsPage() {
  const supabase = await createClient()

  // Fetch Products
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Products</h2>
        <p className="text-muted-foreground mt-2">
          Manage your digital documents, events, and services.
        </p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <TabsList className="bg-white/50 dark:bg-zinc-900/50 border shadow-sm">
            <TabsTrigger value="all">All Products</TabsTrigger>
            <TabsTrigger value="document">Documents</TabsTrigger>
            <TabsTrigger value="event">Events</TabsTrigger>
            <TabsTrigger value="service">Services (Review CV)</TabsTrigger>
          </TabsList>
          <CreateProductModal />
        </div>

        <TabsContent value="all" className="mt-0">
          <ProductTable 
            products={products || []} 
            title="All Products" 
            description="View and manage all available products in your store." 
          />
        </TabsContent>
        <TabsContent value="document" className="mt-0">
          <ProductTable 
            products={(products || []).filter(p => p.type === 'DOCUMENT')} 
            title="Digital Documents" 
            description="Manage your downloadable templates and guides." 
          />
        </TabsContent>
        <TabsContent value="event" className="mt-0">
          <ProductTable 
            products={(products || []).filter(p => p.type === 'EVENT')} 
            title="Events & Webinars" 
            description="Manage your upcoming events and workshops." 
          />
        </TabsContent>
        <TabsContent value="service" className="mt-0">
          <ProductTable 
            products={(products || []).filter(p => p.type === 'SERVICE')} 
            title="Review CV Services" 
            description="Manage your professional review services." 
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ProductTable({ products, title, description }: { products: any[], title: string, description: string }) {
  return (
    <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-border/50 shadow-sm">
      <CardHeader className="pb-6 border-b border-border/50 mb-4">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Title</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date Added</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} className="group">
                <TableCell className="font-medium">{product.title}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-medium bg-slate-50 dark:bg-zinc-800">
                    {product.type}
                  </Badge>
                </TableCell>
                <TableCell>
                  {product.price > 0 ? `Rp ${product.price.toLocaleString('id-ID')}` : 'Free'}
                </TableCell>
                <TableCell>
                  <Badge variant={product.is_active ? 'default' : 'secondary'} className={product.is_active ? 'bg-rose-500 hover:bg-rose-600' : ''}>
                    {product.is_active ? 'Active' : 'Inactive'}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(product.created_at).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
            
            {products.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  No products found in this category.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
