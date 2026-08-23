/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react'

const StoreStatusContext = createContext({
  storeStatus: 'online',
  isOnline: true,
  isConfirmDialogOpen: false,
  pendingStatus: null,
  toggleStoreStatus: () => {},
  requestSetStatus: () => {},
  confirmSetOffline: () => {},
  cancelSetOffline: () => {},
})

const STORE_STATUS_STORAGE_KEY = 'smart_vendor_store_status'

export function StoreStatusContextProvider({ children }) {
  const [storeStatus, setStoreStatus] = useState(() => {
    try {
      const saved = localStorage.getItem(STORE_STATUS_STORAGE_KEY)
      if (saved === 'online' || saved === 'offline') {
        return saved
      }
    } catch {
      // ignore
    }
    return 'online'
  })

  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false)
  const [pendingStatus, setPendingStatus] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORE_STATUS_STORAGE_KEY, storeStatus)
    } catch {
      // ignore
    }
  }, [storeStatus])

  /**
   * Request to change store status.
   * If going to 'offline', we require user confirmation to prevent accidental shop closures.
   * If going to 'online', we activate immediately.
   */
  const requestSetStatus = (newStatus) => {
    if (newStatus === 'offline' && storeStatus === 'online') {
      setPendingStatus('offline')
      setIsConfirmDialogOpen(true)
    } else if (newStatus === 'online' && storeStatus === 'offline') {
      // Activating store online happens directly
      setStoreStatus('online')
    }
  }

  const toggleStoreStatus = () => {
    if (storeStatus === 'online') {
      requestSetStatus('offline')
    } else {
      requestSetStatus('online')
    }
  }

  const confirmSetOffline = () => {
    // This handler can easily be hooked up to an actual backend API call
    setStoreStatus('offline')
    setIsConfirmDialogOpen(false)
    setPendingStatus(null)
  }

  const cancelSetOffline = () => {
    setIsConfirmDialogOpen(false)
    setPendingStatus(null)
  }

  const value = {
    storeStatus,
    isOnline: storeStatus === 'online',
    isConfirmDialogOpen,
    pendingStatus,
    toggleStoreStatus,
    requestSetStatus,
    confirmSetOffline,
    cancelSetOffline,
  }

  return (
    <StoreStatusContext.Provider value={value}>
      {children}
    </StoreStatusContext.Provider>
  )
}

export function useStoreStatus() {
  const context = useContext(StoreStatusContext)
  if (!context) {
    throw new Error('useStoreStatus must be used within a StoreStatusContextProvider')
  }
  return context
}
