import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  MenuItem,
  Typography,
  Box,
  Stack,
  IconButton,
} from '@mui/material'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, Plus, Check, X, Sparkles } from 'lucide-react'
import { hover, tap } from '../motion'

const CATEGORIES = [
  'Staples & Grains',
  'Oils & Ghee',
  'Beverages',
  'Spices & Condiments',
  'Snacks & Bakery',
  'Household Care',
  'Personal Hygiene',
  'Dairy & Fresh',
]

export function AddProductModal({ open, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: 'Staples & Grains',
    stock: '',
    minStock: '',
    unitPrice: '',
    supplier: '',
  })

  const [errors, setErrors] = useState({})
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }))
    }
  }

  const generateSKU = () => {
    const prefix = formData.category.slice(0, 3).toUpperCase()
    const rand = Math.floor(100 + Math.random() * 900)
    setFormData((prev) => ({ ...prev, sku: `${prefix}-${rand}` }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Product name is required'
    if (!formData.sku.trim()) newErrors.sku = 'SKU is required'
    if (!formData.stock || isNaN(formData.stock) || Number(formData.stock) < 0) {
      newErrors.stock = 'Valid stock count is required'
    }
    if (!formData.minStock || isNaN(formData.minStock) || Number(formData.minStock) < 0) {
      newErrors.minStock = 'Valid minimum threshold is required'
    }
    if (!formData.unitPrice || isNaN(formData.unitPrice) || Number(formData.unitPrice) <= 0) {
      newErrors.unitPrice = 'Valid unit price is required'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Trigger success checkmark animation
    setIsSuccess(true)

    const newProduct = {
      id: `INV-${Date.now().toString().slice(-4)}`,
      name: formData.name.trim(),
      sku: formData.sku.trim().toUpperCase(),
      category: formData.category,
      stock: Number(formData.stock),
      minStock: Number(formData.minStock),
      unitPrice: Number(formData.unitPrice),
      supplier: formData.supplier.trim() || 'Direct Wholesale',
      status: Number(formData.stock) <= Number(formData.minStock) / 2
        ? 'critical'
        : Number(formData.stock) <= Number(formData.minStock)
        ? 'low_stock'
        : 'in_stock',
      lastRestocked: new Date().toISOString().split('T')[0],
      turnoverRate: 'High',
    }

    setTimeout(() => {
      onSave(newProduct)
      setIsSuccess(false)
      setFormData({
        name: '',
        sku: '',
        category: 'Staples & Grains',
        stock: '',
        minStock: '',
        unitPrice: '',
        supplier: '',
      })
      onClose()
    }, 1100)
  }

  return (
    <Dialog
      open={open}
      onClose={isSuccess ? undefined : onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            backgroundColor: '#131826',
            backgroundImage: 'none',
            borderRadius: '18px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.65)',
            overflow: 'hidden',
          },
        },
      }}
    >
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <DialogContent sx={{ py: 6, textAlign: 'center' }}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
            >
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(16, 185, 129, 0.15)',
                  border: '2px solid #10b981',
                  color: '#34d399',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                  boxShadow: '0 0 24px rgba(16, 185, 129, 0.35)',
                }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.15, type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <Check size={36} strokeWidth={3} />
                </motion.div>
              </Box>

              <Typography variant="h3" sx={{ color: '#f8fafc', fontWeight: 800, mb: 0.5 }}>
                Product Added Successfully!
              </Typography>
              <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                {formData.name} has been added to live store inventory.
              </Typography>
            </motion.div>
          </DialogContent>
        ) : (
          <form onSubmit={handleSubmit}>
            <DialogTitle sx={{ p: 2.5, pb: 1.5, borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <Package size={20} color="#6366f1" />
                  <Typography variant="h3" sx={{ color: '#f8fafc', fontSize: '1.25rem', fontWeight: 700 }}>
                    Add New Product SKU
                  </Typography>
                </Stack>

                <IconButton
                  size="small"
                  onClick={onClose}
                  sx={{ color: '#94a3b8', '&:hover': { color: '#f8fafc' } }}
                >
                  <X size={18} />
                </IconButton>
              </Stack>
            </DialogTitle>

            <DialogContent sx={{ p: 2.5 }}>
              <Grid container spacing={2} sx={{ mt: 0.5 }}>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Product Name"
                    placeholder="e.g. Royal Basmati Rice (5kg)"
                    value={formData.name}
                    onChange={handleChange('name')}
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 7 }}>
                  <TextField
                    fullWidth
                    label="SKU / Barcode"
                    placeholder="e.g. FMCG-RIC-01"
                    value={formData.sku}
                    onChange={handleChange('sku')}
                    error={Boolean(errors.sku)}
                    helperText={errors.sku}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 5 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={generateSKU}
                    startIcon={<Sparkles size={14} />}
                    sx={{
                      height: '40px',
                      borderColor: 'rgba(99, 102, 241, 0.3)',
                      color: '#818cf8',
                      fontSize: '0.8rem',
                    }}
                  >
                    Auto Generate
                  </Button>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    select
                    fullWidth
                    label="Category"
                    value={formData.category}
                    onChange={handleChange('category')}
                  >
                    {CATEGORIES.map((cat) => (
                      <MenuItem key={cat} value={cat}>
                        {cat}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Supplier / Brand"
                    placeholder="e.g. AgroPure India Ltd."
                    value={formData.supplier}
                    onChange={handleChange('supplier')}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label="Current Stock"
                    type="number"
                    placeholder="25"
                    value={formData.stock}
                    onChange={handleChange('stock')}
                    error={Boolean(errors.stock)}
                    helperText={errors.stock}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label="Min Reorder Level"
                    type="number"
                    placeholder="10"
                    value={formData.minStock}
                    onChange={handleChange('minStock')}
                    error={Boolean(errors.minStock)}
                    helperText={errors.minStock}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label="Unit Price (₹)"
                    type="number"
                    placeholder="650"
                    value={formData.unitPrice}
                    onChange={handleChange('unitPrice')}
                    error={Boolean(errors.unitPrice)}
                    helperText={errors.unitPrice}
                  />
                </Grid>
              </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 2.5, pt: 1, borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <Button
                variant="outlined"
                onClick={onClose}
                sx={{ color: '#94a3b8', borderColor: 'rgba(255, 255, 255, 0.12)' }}
              >
                Cancel
              </Button>

              <motion.div whileHover={hover.button} whileTap={tap.button}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  startIcon={<Plus size={16} />}
                >
                  Add to Inventory
                </Button>
              </motion.div>
            </DialogActions>
          </form>
        )}
      </AnimatePresence>
    </Dialog>
  )
}
