import { useState } from 'react'
import { Boxes, MousePointerClick, Package, PackageX } from 'lucide-react'
import {
  DataTable,
  type DataTableColumn,
} from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

type Product = {
  id: number
  name: string
  category: string
  price: number
  stock: number
}

const products: Product[] = [
  { id: 1, name: 'Mechanical Keyboard', category: 'Peripherals', price: 89.99, stock: 24 },
  { id: 2, name: 'Wireless Mouse', category: 'Peripherals', price: 39.5, stock: 0 },
  { id: 3, name: '27" 4K Monitor', category: 'Displays', price: 329.0, stock: 8 },
  { id: 4, name: 'USB-C Hub', category: 'Accessories', price: 49.99, stock: 53 },
  { id: 5, name: 'Laptop Stand', category: 'Accessories', price: 27.0, stock: 0 },
]

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export default function ProductsPage() {
  const [clickable, setClickable] = useState(true)
  const [selected, setSelected] = useState<Product | null>(null)

  const inStock = products.filter((p) => p.stock > 0).length
  const outOfStock = products.length - inStock
  const inventoryValue = products.reduce(
    (sum, p) => sum + p.price * p.stock,
    0,
  )

  const summary = [
    { label: 'Products', value: String(products.length), icon: Package },
    { label: 'Out of stock', value: String(outOfStock), icon: PackageX },
    {
      label: 'Inventory value',
      value: currency.format(inventoryValue),
      icon: Boxes,
    },
  ]

  const columns: DataTableColumn<Product>[] = [
    {
      key: 'name',
      header: 'Product',
      cell: (row) => <span className="font-medium">{row.name}</span>,
    },
    {
      key: 'category',
      header: 'Category',
      cell: (row) => <Badge variant="secondary">{row.category}</Badge>,
    },
    {
      key: 'price',
      header: 'Price',
      align: 'right',
      cell: (row) => currency.format(row.price),
    },
    {
      key: 'stock',
      header: 'Stock',
      align: 'center',
      cell: (row) => (
        <Badge variant={row.stock === 0 ? 'error' : 'success'}>
          {row.stock === 0 ? 'Out of stock' : `${row.stock} in stock`}
        </Badge>
      ),
    },
  ]

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground">
            Demo of the reusable <code>DataTable</code> component: custom cells,
            alignment, and an optional clickable-rows mode.
          </p>
        </div>
        <Button
          variant={clickable ? 'default' : 'outline'}
          size="sm"
          onClick={() => {
            setClickable((c) => !c)
            setSelected(null)
          }}
        >
          <MousePointerClick className="mr-2 h-4 w-4" />
          Clickable rows: {clickable ? 'On' : 'Off'}
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {summary.map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <CardContent className="flex items-center gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-2xl font-bold tracking-tight">
                  {value}
                </div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div className="space-y-1.5">
            <CardTitle className="text-lg">Catalog</CardTitle>
            <CardDescription>{inStock} of {products.length} in stock</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable
            columns={columns}
            data={products}
            getRowId={(row) => row.id}
            onRowClick={clickable ? (row) => setSelected(row) : undefined}
            emptyMessage="No products found."
            className="rounded-none border-0 border-t"
          />
        </CardContent>
      </Card>

      {clickable && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Selected product</CardTitle>
            <CardDescription>
              Updated from the table's <code>onRowClick</code> callback.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selected ? (
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
                <dt className="text-muted-foreground">Name</dt>
                <dd className="font-medium">{selected.name}</dd>
                <dt className="text-muted-foreground">Category</dt>
                <dd>
                  <Badge variant="secondary">{selected.category}</Badge>
                </dd>
                <dt className="text-muted-foreground">Price</dt>
                <dd className="font-medium">{currency.format(selected.price)}</dd>
                <dt className="text-muted-foreground">Stock</dt>
                <dd>
                  <Badge variant={selected.stock === 0 ? 'error' : 'success'}>
                    {selected.stock === 0
                      ? 'Out of stock'
                      : `${selected.stock} in stock`}
                  </Badge>
                </dd>
              </dl>
            ) : (
              <div className="flex flex-col items-center gap-2 py-6 text-center text-muted-foreground">
                <MousePointerClick className="h-6 w-6" />
                <p className="text-sm">Click a row to see details.</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
