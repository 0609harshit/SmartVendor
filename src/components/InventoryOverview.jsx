import { useState, useMemo } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  TextField,
  InputAdornment,
  Box,
  Stack,
  Tooltip,
} from '@mui/material'
import { motion } from 'framer-motion'
import { Search, Plus, RotateCw, AlertTriangle, CheckCircle2, PackageCheck } from 'lucide-react'
import { AnimatedProgressBar } from '../AnimatedComponents'
import { hover, tap } from '../motion'

const statusConfig = {
  in_stock: {
    label: 'Healthy',
    color: '#10b981',
    bgColor: 'rgba(16, 185, 129, 0.12)',
    icon: CheckCircle2,
  },
  low_stock: {
    label: 'Low Stock',
    color: '#f59e0b',
    bgColor: 'rgba(245, 158, 11, 0.12)',
    icon: AlertTriangle,
  },
  critical: {
    label: 'Critical Shortage',
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.12)',
    icon: AlertTriangle,
  },
}

export function InventoryOverview({
  inventory = [],
  onRestockItem,
  onAddProduct,
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('ALL')

  const categories = useMemo(() => {
    const cats = new Set(inventory.map((item) => item.category))
    return ['ALL', ...Array.from(cats)]
  }, [inventory])

  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.supplier.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCat = categoryFilter === 'ALL' || item.category === categoryFilter
      return matchesSearch && matchesCat
    })
  }, [inventory, searchTerm, categoryFilter])

  return (
    <Card
      id="inventory"
      sx={{
        borderRadius: '16px',
        backgroundColor: '#131826',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.35)',
      }}
    >
      <CardHeader
        title={
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            sx={{
              alignItems: { xs: 'flex-start', sm: 'center' },
              justifyContent: 'space-between',
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <PackageCheck size={20} color="#6366f1" />
              <Typography variant="h3" sx={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 700 }}>
                Inventory & Stock Health
              </Typography>
            </Stack>

            <motion.div whileHover={hover.button} whileTap={tap.button}>
              <Button
                variant="contained"
                color="primary"
                size="small"
                startIcon={<Plus size={15} />}
                onClick={onAddProduct}
                sx={{ fontSize: '0.8rem', py: 0.7, px: 1.6 }}
              >
                Add Product
              </Button>
            </motion.div>
          </Stack>
        }
        subheader={
          <Typography variant="body2" sx={{ color: '#94a3b8', mt: 0.25 }}>
            Real-time SKU balances, reorder triggers, and distributor replenishment
          </Typography>
        }
        sx={{ pb: 1 }}
      />

      <CardContent sx={{ pt: 1 }}>
        {/* Search & Filter Controls */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{
            alignItems: { xs: 'stretch', sm: 'center' },
            justifyContent: 'space-between',
            mb: 2.5,
          }}
        >
          <TextField
            size="small"
            placeholder="Search SKU, name, or supplier..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={15} color="#64748b" />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              maxWidth: { sm: 280 },
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
              },
            }}
          />

          <Stack direction="row" spacing={0.75} sx={{ overflowX: 'auto', pb: { xs: 1, sm: 0 } }}>
            {categories.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                size="small"
                onClick={() => setCategoryFilter(cat)}
                sx={{
                  cursor: 'pointer',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  backgroundColor:
                    categoryFilter === cat ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                  color: categoryFilter === cat ? '#818cf8' : '#94a3b8',
                  border:
                    categoryFilter === cat
                      ? '1px solid rgba(99, 102, 241, 0.4)'
                      : '1px solid rgba(255, 255, 255, 0.06)',
                  '&:hover': {
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                  },
                }}
              />
            ))}
          </Stack>
        </Stack>

        {/* Inventory Table */}
        <TableContainer sx={{ borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
          <Table size="small">
            <TableHead sx={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
              <TableRow>
                <TableCell sx={{ color: '#94a3b8', fontWeight: 600, fontSize: '0.75rem' }}>PRODUCT & SKU</TableCell>
                <TableCell sx={{ color: '#94a3b8', fontWeight: 600, fontSize: '0.75rem' }}>CATEGORY</TableCell>
                <TableCell sx={{ color: '#94a3b8', fontWeight: 600, fontSize: '0.75rem' }}>STOCK LEVEL</TableCell>
                <TableCell sx={{ color: '#94a3b8', fontWeight: 600, fontSize: '0.75rem' }}>STATUS</TableCell>
                <TableCell align="right" sx={{ color: '#94a3b8', fontWeight: 600, fontSize: '0.75rem' }}>
                  UNIT PRICE
                </TableCell>
                <TableCell align="right" sx={{ color: '#94a3b8', fontWeight: 600, fontSize: '0.75rem' }}>
                  ACTIONS
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredInventory.map((item) => {
                const status = statusConfig[item.status] || statusConfig.in_stock
                const StatusIcon = status.icon
                const maxRef = Math.max(item.minStock * 2, item.stock, 40)

                return (
                  <TableRow
                    key={item.id}
                    hover
                    sx={{
                      transition: 'background-color 0.15s ease',
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.025) !important',
                      },
                    }}
                  >
                    {/* Name & SKU */}
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 600, fontSize: '0.85rem' }}>
                          {item.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.72rem' }}>
                          SKU: {item.sku} • {item.supplier}
                        </Typography>
                      </Box>
                    </TableCell>

                    {/* Category */}
                    <TableCell>
                      <Chip
                        label={item.category}
                        size="small"
                        sx={{
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          color: '#cbd5e1',
                          fontSize: '0.7rem',
                          height: '22px',
                        }}
                      />
                    </TableCell>

                    {/* Stock Level Bar */}
                    <TableCell sx={{ minWidth: 140 }}>
                      <Box>
                        <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" sx={{ color: '#f8fafc', fontWeight: 600 }}>
                            {item.stock} units
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            Min: {item.minStock}
                          </Typography>
                        </Stack>
                        <AnimatedProgressBar
                          value={item.stock}
                          max={maxRef}
                          height={5}
                          color={status.color}
                        />
                      </Box>
                    </TableCell>

                    {/* Status Pill */}
                    <TableCell>
                      <Chip
                        icon={<StatusIcon size={12} color={status.color} />}
                        label={status.label}
                        size="small"
                        sx={{
                          backgroundColor: status.bgColor,
                          color: status.color,
                          fontWeight: 700,
                          fontSize: '0.68rem',
                          height: '22px',
                          border: `1px solid ${status.color}30`,
                        }}
                      />
                    </TableCell>

                    {/* Unit Price */}
                    <TableCell align="right">
                      <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 600 }}>
                        ₹{item.unitPrice.toLocaleString()}
                      </Typography>
                    </TableCell>

                    {/* Action: Quick Restock */}
                    <TableCell align="right">
                      <Tooltip title="Quick Restock (+20 units)" arrow>
                        <span>
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => onRestockItem && onRestockItem(item.id, 20)}
                            startIcon={<RotateCw size={12} />}
                            sx={{
                              fontSize: '0.7rem',
                              py: 0.3,
                              px: 1,
                              borderColor: 'rgba(255, 255, 255, 0.12)',
                              color: '#94a3b8',
                              '&:hover': {
                                borderColor: '#6366f1',
                                color: '#818cf8',
                                backgroundColor: 'rgba(99, 102, 241, 0.08)',
                              },
                            }}
                          >
                            Restock
                          </Button>
                        </span>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  )
}
