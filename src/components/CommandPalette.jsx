import { useState, useEffect, useMemo } from 'react'
import {
  Dialog,
  DialogContent,
  TextField,
  InputAdornment,
  Typography,
  Box,
  Stack,
  Chip,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material'
import {
  Search,
  Package,
  CreditCard,
  Sparkles,
  PlusCircle,
  Receipt,
  Download,
  ArrowRight,
} from 'lucide-react'

export function CommandPalette({
  open,
  onClose,
  inventory = [],
  lending = [],
  schemes = [],
  onSelectAction,
}) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) {
          onClose()
        } else {
          onSelectAction && onSelectAction({ type: 'toggle_palette' })
        }
      }
      if (e.key === 'Escape' && open) {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose, onSelectAction])

  const results = useMemo(() => {
    if (!query.trim()) {
      return {
        actions: [
          { id: 'act-1', type: 'action', title: 'Add New Product SKU', icon: PlusCircle, color: '#6366f1' },
          { id: 'act-2', type: 'action', title: 'Open Quick POS Billing', icon: Receipt, color: '#f59e0b' },
          { id: 'act-3', type: 'action', title: 'Export Store Financial Report', icon: Download, color: '#14b8a6' },
        ],
        products: inventory.slice(0, 3),
        lending: lending.slice(0, 2),
        schemes: schemes.slice(0, 2),
      }
    }

    const q = query.toLowerCase()
    return {
      actions: [
        { id: 'act-1', type: 'action', title: 'Add New Product SKU', icon: PlusCircle, color: '#6366f1' },
        { id: 'act-2', type: 'action', title: 'Open Quick POS Billing', icon: Receipt, color: '#f59e0b' },
      ].filter((a) => a.title.toLowerCase().includes(q)),
      products: inventory.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.sku.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q)
      ),
      lending: lending.filter(
        (l) =>
          l.customer.toLowerCase().includes(q) ||
          l.phone.includes(q) ||
          l.items.toLowerCase().includes(q)
      ),
      schemes: schemes.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      ),
    }
  }, [query, inventory, lending, schemes])

  const handleItemClick = (item) => {
    onClose()
    if (onSelectAction) {
      onSelectAction(item)
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            backgroundColor: '#131826',
            backgroundImage: 'none',
            borderRadius: '18px',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 25px 60px -10px rgba(0, 0, 0, 0.7)',
            overflow: 'hidden',
            m: 2,
          },
        },
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        {/* Search Bar */}
        <Box sx={{ p: 2, borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <TextField
            autoFocus
            fullWidth
            placeholder="Type a command or search products, khata customers, schemes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            variant="standard"
            slotProps={{
              input: {
                disableUnderline: true,
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={18} color="#818cf8" style={{ marginRight: 8 }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <Chip
                      label="ESC"
                      size="small"
                      onClick={onClose}
                      sx={{
                        cursor: 'pointer',
                        height: '20px',
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        color: '#94a3b8',
                      }}
                    />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              '& input': {
                color: '#f8fafc',
                fontSize: '0.95rem',
                p: 0.5,
              },
            }}
          />
        </Box>

        {/* Results List */}
        <Box sx={{ maxHeight: 380, overflowY: 'auto', p: 1.5 }}>
          {/* Quick Actions */}
          {results.actions.length > 0 && (
            <Box sx={{ mb: 1.5 }}>
              <Typography variant="caption" sx={{ px: 1.5, py: 0.5, color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Quick Actions
              </Typography>
              <List dense sx={{ pt: 0.5 }}>
                {results.actions.map((act) => {
                  const Icon = act.icon
                  return (
                    <ListItem key={act.id} disablePadding sx={{ mb: 0.5 }}>
                      <ListItemButton
                        onClick={() => handleItemClick(act)}
                        sx={{
                          borderRadius: '10px',
                          p: '8px 12px',
                          '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)' },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 32, color: act.color }}>
                          <Icon size={16} />
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 600 }}>
                              {act.title}
                            </Typography>
                          }
                        />
                        <ArrowRight size={14} color="#64748b" />
                      </ListItemButton>
                    </ListItem>
                  )
                })}
              </List>
            </Box>
          )}

          {/* Products */}
          {results.products.length > 0 && (
            <Box sx={{ mb: 1.5 }}>
              <Typography variant="caption" sx={{ px: 1.5, py: 0.5, color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Products & Inventory ({results.products.length})
              </Typography>
              <List dense sx={{ pt: 0.5 }}>
                {results.products.map((item) => (
                  <ListItem key={item.id} disablePadding sx={{ mb: 0.5 }}>
                    <ListItemButton
                      onClick={() => handleItemClick({ type: 'product', item })}
                      sx={{
                        borderRadius: '10px',
                        p: '8px 12px',
                        '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)' },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 32, color: '#6366f1' }}>
                        <Package size={16} />
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 600 }}>
                            {item.name}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                            SKU: {item.sku} • {item.stock} in stock • ₹{item.unitPrice}
                          </Typography>
                        }
                      />
                      <Chip
                        label={item.category}
                        size="small"
                        sx={{
                          height: '20px',
                          fontSize: '0.68rem',
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          color: '#94a3b8',
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </Box>
          )}

          {/* Khata Customers */}
          {results.lending.length > 0 && (
            <Box sx={{ mb: 1.5 }}>
              <Typography variant="caption" sx={{ px: 1.5, py: 0.5, color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Khata & Credit Customers ({results.lending.length})
              </Typography>
              <List dense sx={{ pt: 0.5 }}>
                {results.lending.map((lend) => (
                  <ListItem key={lend.id} disablePadding sx={{ mb: 0.5 }}>
                    <ListItemButton
                      onClick={() => handleItemClick({ type: 'lending', item: lend })}
                      sx={{
                        borderRadius: '10px',
                        p: '8px 12px',
                        '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)' },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 32, color: '#f59e0b' }}>
                        <CreditCard size={16} />
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 600 }}>
                            {lend.customer}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                            {lend.phone} • Due: {lend.dueDate}
                          </Typography>
                        }
                      />
                      <Typography variant="body2" sx={{ color: '#f87171', fontWeight: 700 }}>
                        ₹{lend.amount}
                      </Typography>
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </Box>
          )}

          {/* Schemes */}
          {results.schemes.length > 0 && (
            <Box>
              <Typography variant="caption" sx={{ px: 1.5, py: 0.5, color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Active Festival Schemes
              </Typography>
              <List dense sx={{ pt: 0.5 }}>
                {results.schemes.map((sch) => (
                  <ListItem key={sch.id} disablePadding sx={{ mb: 0.5 }}>
                    <ListItemButton
                      onClick={() => handleItemClick({ type: 'scheme', item: sch })}
                      sx={{
                        borderRadius: '10px',
                        p: '8px 12px',
                        '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.05)' },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 32, color: '#14b8a6' }}>
                        <Sparkles size={16} />
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography variant="body2" sx={{ color: '#f8fafc', fontWeight: 600 }}>
                            {sch.title}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                            Code: {sch.code} • {sch.discount}
                          </Typography>
                        }
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </Box>
          )}
        </Box>

        {/* Footer info */}
        <Box
          sx={{
            p: '10px 16px',
            backgroundColor: 'rgba(11, 15, 25, 0.9)',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Typography variant="caption" sx={{ color: '#64748b' }}>
              Navigate with <span style={{ color: '#94a3b8', fontWeight: 600 }}>↑ / ↓</span>
            </Typography>
            <Typography variant="caption" sx={{ color: '#64748b' }}>•</Typography>
            <Typography variant="caption" sx={{ color: '#64748b' }}>
              Select with <span style={{ color: '#94a3b8', fontWeight: 600 }}>Enter</span>
            </Typography>
          </Stack>

          <Typography variant="caption" sx={{ color: '#818cf8', fontWeight: 600 }}>
            Smart Vendor Command
          </Typography>
        </Box>
      </DialogContent>
    </Dialog>
  )
}
