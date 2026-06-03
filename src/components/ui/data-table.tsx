import * as React from 'react'
import { cn } from '@/lib/utils'

export interface DataTableColumn<T> {
  /** Unique key for the column. Used as React key and default accessor. */
  key: string
  /** Text/content shown in the header cell. */
  header: React.ReactNode
  /**
   * How to render a cell for this column. If omitted, the row is indexed by
   * `key` (e.g. `row["name"]`) and the value is rendered as-is.
   */
  cell?: (row: T, rowIndex: number) => React.ReactNode
  /** Horizontal alignment of header + cells. Defaults to 'left'. */
  align?: 'left' | 'center' | 'right'
  /** Extra classes applied to every body cell in this column. */
  className?: string
  /** Extra classes applied to the header cell only. */
  headerClassName?: string
}

export interface DataTableProps<T> {
  /** Column definitions (the "headers"). */
  columns: DataTableColumn<T>[]
  /** Row data. */
  data: T[]
  /**
   * Called when a row is clicked. Providing this makes rows clickable
   * (hover styles, pointer cursor, keyboard accessible). Omit to keep
   * rows static.
   */
  onRowClick?: (row: T, rowIndex: number) => void
  /** Derive a stable React key for each row. Defaults to the row index. */
  getRowId?: (row: T, rowIndex: number) => React.Key
  /** Content shown when `data` is empty. */
  emptyMessage?: React.ReactNode
  /** Classes for the outer wrapper (border, rounding, overflow). */
  className?: string
  /** Classes for the <table> element. */
  tableClassName?: string
  /** Classes for the <thead> element. */
  headerRowClassName?: string
  /** Classes applied to every body <tr>. */
  rowClassName?: string
}

const alignClass = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
} as const

function DataTableInner<T>(
  {
    columns,
    data,
    onRowClick,
    getRowId,
    emptyMessage = 'No data',
    className,
    tableClassName,
    headerRowClassName,
    rowClassName,
  }: DataTableProps<T>,
  ref: React.ForwardedRef<HTMLTableElement>,
) {
  const clickable = typeof onRowClick === 'function'

  return (
    <div
      className={cn(
        'w-full overflow-x-auto rounded-lg border bg-card text-card-foreground',
        className,
      )}
    >
      <table className={cn('w-full caption-bottom text-sm', tableClassName)} ref={ref}>
        <thead className={cn('border-b bg-muted/50', headerRowClassName)}>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  'h-12 px-4 align-middle font-medium text-muted-foreground',
                  alignClass[column.align ?? 'left'],
                  column.headerClassName,
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="h-24 px-4 text-center text-muted-foreground"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={getRowId ? getRowId(row, rowIndex) : rowIndex}
                className={cn(
                  'border-b transition-colors last:border-0',
                  clickable &&
                    'cursor-pointer hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none',
                  rowClassName,
                )}
                onClick={
                  clickable ? () => onRowClick(row, rowIndex) : undefined
                }
                onKeyDown={
                  clickable
                    ? (event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          onRowClick(row, rowIndex)
                        }
                      }
                    : undefined
                }
                tabIndex={clickable ? 0 : undefined}
                role={clickable ? 'button' : undefined}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      'p-4 align-middle',
                      alignClass[column.align ?? 'left'],
                      column.className,
                    )}
                  >
                    {column.cell
                      ? column.cell(row, rowIndex)
                      : ((row as Record<string, React.ReactNode>)[column.key] ??
                        null)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

/**
 * A reusable, generic data table. Pass `columns` (headers) and `data`.
 * Provide `onRowClick` to make rows clickable; omit it for a static table.
 * Every cell can be customized via `cell`, and styling via the `*ClassName` props.
 */
export const DataTable = React.forwardRef(DataTableInner) as <T>(
  props: DataTableProps<T> & { ref?: React.ForwardedRef<HTMLTableElement> },
) => React.ReactElement
