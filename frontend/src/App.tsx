import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { useState, createContext, useContext } from 'react'
import { 
  AppBar, Toolbar, Typography, Box, Drawer, List, ListItem, 
  ListItemIcon, ListItemText, Container, CssBaseline, Paper,
  Grid, Card, CardContent, Button, TextField, Dialog,
  DialogTitle, DialogContent, DialogActions, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Chip,
  Menu, MenuItem, Divider, Badge, IconButton, RadioGroup, Radio,
  FormControlLabel, FormControl, FormLabel
} from '@mui/material'
import {
  Dashboard as DashboardIcon,
  LocalShipping,
  People,
  Warehouse,
  Assessment,
  Settings as SettingsIcon,
  AttachMoney,
  Build,
  Add,
  Notifications,
  AccountCircle,
  Search,
  TrendingUp,
  Schedule,
  LocationOn,
  Speed,
  CheckCircle,
  Palette
} from '@mui/icons-material'

const drawerWidth = 280

interface Vehicle {
  id: number
  unitNumber: string
  make: string
  model: string
  year: number
  vin: string
  status: string
  mileage: number
}

type ThemeMode = 'orest' | 'modern' | 'dark' | 'classic'

interface ThemeContextType {
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
}

const ThemeContext = createContext<ThemeContextType>({
  themeMode: 'orest',
  setThemeMode: () => {},
})

const themes = {
  orest: createTheme({
    palette: {
      mode: 'light',
      primary: { main: '#1a4d8f', light: '#2563eb', dark: '#0d2847' },
      secondary: { main: '#dc2626', light: '#ef4444', dark: '#991b1b' },
      background: { default: '#f5f7fa', paper: '#ffffff' },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      h4: { fontWeight: 700, color: '#1a4d8f' },
    },
  }),
  modern: createTheme({
    palette: {
      mode: 'light',
      primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5' },
      secondary: { main: '#ec4899', light: '#f472b6', dark: '#db2777' },
      background: { default: '#f8fafc', paper: '#ffffff' },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", sans-serif',
      h4: { fontWeight: 700 },
    },
    shape: { borderRadius: 16 },
  }),
  dark: createTheme({
    palette: {
      mode: 'dark',
      primary: { main: '#3b82f6', light: '#60a5fa', dark: '#2563eb' },
      secondary: { main: '#10b981', light: '#34d399', dark: '#059669' },
      background: { default: '#0f172a', paper: '#1e293b' },
    },
    typography: {
      fontFamily: '"Roboto", sans-serif',
      h4: { fontWeight: 700 },
    },
  }),
  classic: createTheme({
    palette: {
      mode: 'light',
      primary: { main: '#1976d2', light: '#42a5f5', dark: '#1565c0' },
      secondary: { main: '#dc004e', light: '#f73378', dark: '#9a0036' },
      background: { default: '#fafafa', paper: '#ffffff' },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", sans-serif',
    },
  }),
}

function Dashboard() {
  const { themeMode } = useContext(ThemeContext)
  
  const stats = [
    { title: 'Active Shipments', value: '156', change: '+12%', icon: <LocalShipping fontSize="large" />, color: '#1a4d8f', bgColor: '#e3f2fd' },
    { title: 'Available Trucks', value: '42', change: '+5%', icon: <LocalShipping fontSize="large" />, color: '#10b981', bgColor: '#d1fae5' },
    { title: 'Active Drivers', value: '89', change: '+8%', icon: <People fontSize="large" />, color: '#f59e0b', bgColor: '#fef3c7' },
    { title: 'Revenue (MTD)', value: '$287,430', change: '+23%', icon: <AttachMoney fontSize="large" />, color: '#dc2626', bgColor: '#fee2e2' },
  ]

  const recentShipments = [
    { id: 'ORE-2401', from: 'Chicago, IL', to: 'New York, NY', status: 'In Transit', driver: 'John Smith', eta: '2 hours' },
    { id: 'ORE-2402', from: 'Los Angeles, CA', to: 'Phoenix, AZ', status: 'Delivered', driver: 'Maria Garcia', eta: 'Completed' },
    { id: 'ORE-2403', from: 'Dallas, TX', to: 'Houston, TX', status: 'Loading', driver: 'James Wilson', eta: '4 hours' },
    { id: 'ORE-2404', from: 'Miami, FL', to: 'Atlanta, GA', status: 'In Transit', driver: 'Sarah Johnson', eta: '3 hours' },
  ]

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Operations Dashboard
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Real-time overview of your transportation operations
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography color="textSecondary" variant="body2" gutterBottom>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" sx={{ mt: 1, mb: 1, fontWeight: 700 }}>
                      {stat.value}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <TrendingUp sx={{ fontSize: 16, color: '#10b981', mr: 0.5 }} />
                      <Typography variant="body2" sx={{ color: '#10b981', fontWeight: 600 }}>
                        {stat.change} this month
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ 
                    bgcolor: themeMode === 'dark' ? 'rgba(59, 130, 246, 0.2)' : stat.bgColor, 
                    color: themeMode === 'dark' ? '#60a5fa' : stat.color,
                    width: 60, 
                    height: 60, 
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {stat.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6">Active Shipments</Typography>
              <Button variant="outlined" size="small">View All</Button>
            </Box>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: themeMode === 'dark' ? 'rgba(255,255,255,0.05)' : '#f8fafc' }}>
                    <TableCell sx={{ fontWeight: 600 }}>Shipment ID</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Route</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Driver</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>ETA</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentShipments.map((shipment) => (
                    <TableRow key={shipment.id} hover>
                      <TableCell sx={{ fontWeight: 600, color: 'primary.main' }}>{shipment.id}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <LocationOn sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
                          <Typography variant="body2">{shipment.from} → {shipment.to}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>{shipment.driver}</TableCell>
                      <TableCell>
                        <Chip 
                          label={shipment.status} 
                          size="small"
                          color={shipment.status === 'Delivered' ? 'success' : shipment.status === 'In Transit' ? 'primary' : 'default'}
                          icon={shipment.status === 'Delivered' ? <CheckCircle /> : undefined}
                        />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Schedule sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
                          <Typography variant="body2">{shipment.eta}</Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 3, height: '100%', bgcolor: 'primary.main', color: 'white' }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'white' }}>
              Performance Metrics
            </Typography>
            <Box sx={{ mt: 3 }}>
              <Box sx={{ mb: 3, p: 2, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Speed sx={{ mr: 1 }} />
                  <Typography variant="body2">On-Time Delivery Rate</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'white' }}>96.8%</Typography>
              </Box>
              <Box sx={{ mb: 3, p: 2, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <LocalShipping sx={{ mr: 1 }} />
                  <Typography variant="body2">Avg Delivery Time</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'white' }}>2.1 days</Typography>
              </Box>
              <Box sx={{ p: 2, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <CheckCircle sx={{ mr: 1 }} />
                  <Typography variant="body2">Fleet Utilization</Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'white' }}>84.5%</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}

function FleetManagement() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([
    { id: 1, unitNumber: 'ORE-T001', make: 'Freightliner', model: 'Cascadia', year: 2022, vin: '1FUJGHDV8NLAA1234', status: 'Available', mileage: 45000 },
    { id: 2, unitNumber: 'ORE-T002', make: 'Kenworth', model: 'T680', year: 2021, vin: '1XKYDP9X1MJ123456', status: 'In Use', mileage: 78000 },
    { id: 3, unitNumber: 'ORE-T003', make: 'Peterbilt', model: '579', year: 2023, vin: '1XP5DB9X5PD123456', status: 'Available', mileage: 12000 },
    { id: 4, unitNumber: 'ORE-TRL001', make: 'Utility', model: 'Reefer', year: 2023, vin: '1UYVS25338M123456', status: 'Maintenance', mileage: 23000 },
  ])

  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    unitNumber: '',
    make: '',
    model: '',
    year: '',
    vin: '',
    licensePlate: '',
    vehicleType: 'truck',
  })

  const handleOpen = () => setOpen(true)
  const handleClose = () => {
    setOpen(false)
    setFormData({ unitNumber: '', make: '', model: '', year: '', vin: '', licensePlate: '', vehicleType: 'truck' })
  }

  const handleSubmit = () => {
    const newVehicle: Vehicle = {
      id: vehicles.length + 1,
      unitNumber: formData.unitNumber,
      make: formData.make,
      model: formData.model,
      year: parseInt(formData.year),
      vin: formData.vin,
      status: 'Available',
      mileage: 0,
    }
    setVehicles([...vehicles, newVehicle])
    handleClose()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" gutterBottom>Fleet Management</Typography>
          <Typography variant="body1" color="textSecondary">Manage all vehicles and equipment</Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} size="large" onClick={handleOpen}>
          Add Vehicle
        </Button>
      </Box>

      <Paper sx={{ p: 3 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'action.hover' }}>
                <TableCell sx={{ fontWeight: 600 }}>Unit Number</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Vehicle</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Year</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>VIN</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Mileage</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {vehicles.map((vehicle) => (
                <TableRow key={vehicle.id} hover>
                  <TableCell sx={{ fontWeight: 600, color: 'primary.main' }}>{vehicle.unitNumber}</TableCell>
                  <TableCell>{vehicle.make} {vehicle.model}</TableCell>
                  <TableCell>{vehicle.year}</TableCell>
                  <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>{vehicle.vin}</TableCell>
                  <TableCell>{vehicle.mileage.toLocaleString()} mi</TableCell>
                  <TableCell>
                    <Chip 
                      label={vehicle.status} 
                      size="small"
                      color={vehicle.status === 'Available' ? 'success' : vehicle.status === 'In Use' ? 'primary' : 'warning'}
                    />
                  </TableCell>
                  <TableCell>
                    <Button size="small" variant="outlined">Edit</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>Add New Vehicle</DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Unit Number" name="unitNumber" value={formData.unitNumber} onChange={handleChange} required placeholder="ORE-T001" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Vehicle Type" name="vehicleType" value={formData.vehicleType} onChange={handleChange} SelectProps={{ native: true }}>
                <option value="truck">Truck</option>
                <option value="trailer">Trailer</option>
                <option value="forklift">Forklift</option>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Make" name="make" value={formData.make} onChange={handleChange} required placeholder="Freightliner" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Model" name="model" value={formData.model} onChange={handleChange} required placeholder="Cascadia" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Year" name="year" type="number" value={formData.year} onChange={handleChange} required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="License Plate" name="licensePlate" value={formData.licensePlate} onChange={handleChange} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="VIN" name="vin" value={formData.vin} onChange={handleChange} required helperText="17-character Vehicle Identification Number" />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">Add Vehicle</Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}

function Settings() {
  const { themeMode, setThemeMode } = useContext(ThemeContext)

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>Settings</Typography>
      <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
        Customize your TMS experience
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Palette sx={{ mr: 2, fontSize: 32, color: 'primary.main' }} />
              <Box>
                <Typography variant="h6">Design Theme</Typography>
                <Typography variant="body2" color="textSecondary">
                  Choose your preferred interface design
                </Typography>
              </Box>
            </Box>

            <FormControl component="fieldset">
              <FormLabel component="legend">Select Theme</FormLabel>
              <RadioGroup value={themeMode} onChange={(e) => setThemeMode(e.target.value as ThemeMode)}>
                <FormControlLabel 
                  value="orest" 
                  control={<Radio />} 
                  label={
                    <Box>
                      <Typography variant="body1" fontWeight={600}>Orest Express (Default)</Typography>
                      <Typography variant="body2" color="textSecondary">Professional blue theme matching Orest Express branding</Typography>
                    </Box>
                  }
                />
                <FormControlLabel 
                  value="modern" 
                  control={<Radio />} 
                  label={
                    <Box>
                      <Typography variant="body1" fontWeight={600}>Modern</Typography>
                      <Typography variant="body2" color="textSecondary">Contemporary indigo and pink with rounded corners</Typography>
                    </Box>
                  }
                />
                <FormControlLabel 
                  value="dark" 
                  control={<Radio />} 
                  label={
                    <Box>
                      <Typography variant="body1" fontWeight={600}>Dark Mode</Typography>
                      <Typography variant="body2" color="textSecondary">Easy on the eyes for night work</Typography>
                    </Box>
                  }
                />
                <FormControlLabel 
                  value="classic" 
                  control={<Radio />} 
                  label={
                    <Box>
                      <Typography variant="body1" fontWeight={600}>Classic</Typography>
                      <Typography variant="body2" color="textSecondary">Traditional Material Design</Typography>
                    </Box>
                  }
                />
              </RadioGroup>
            </FormControl>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4, bgcolor: 'primary.main', color: 'white', height: '100%' }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'white' }}>
              Preview
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
              Your current theme: <strong>{themeMode.charAt(0).toUpperCase() + themeMode.slice(1)}</strong>
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Box sx={{ bgcolor: 'rgba(255,255,255,0.2)', p: 2, borderRadius: 2, flex: 1, minWidth: 120 }}>
                <Typography variant="caption">Primary</Typography>
                <Box sx={{ width: '100%', height: 40, bgcolor: 'primary.dark', borderRadius: 1, mt: 1 }} />
              </Box>
              <Box sx={{ bgcolor: 'rgba(255,255,255,0.2)', p: 2, borderRadius: 2, flex: 1, minWidth: 120 }}>
                <Typography variant="caption">Secondary</Typography>
                <Box sx={{ width: '100%', height: 40, bgcolor: 'secondary.main', borderRadius: 1, mt: 1 }} />
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}

function ComingSoon({ title }: { title: string }) {
  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Paper sx={{ p: 6, textAlign: 'center', bgcolor: 'primary.main', color: 'white' }}>
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, color: 'white' }}>{title}</Typography>
        <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>This module is under development</Typography>
        <Schedule sx={{ fontSize: 80, opacity: 0.5 }} />
      </Paper>
    </Container>
  )
}

function AppContent() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const location = useLocation()

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Fleet', icon: <LocalShipping />, path: '/fleet' },
    { text: 'Drivers', icon: <People />, path: '/drivers' },
    { text: 'Warehouse', icon: <Warehouse />, path: '/warehouse' },
    { text: 'Financial', icon: <AttachMoney />, path: '/financial' },
    { text: 'Maintenance', icon: <Build />, path: '/maintenance' },
    { text: 'Reports', icon: <Assessment />, path: '/reports' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
  ]

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, boxShadow: 2 }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
            <Box 
              component="img" 
              src="/logo.svg" 
              alt="Orest Express" 
              sx={{ height: 40, mr: 2 }}
              onError={(e: any) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
            <Box sx={{ display: 'none', alignItems: 'center' }}>
              <LocalShipping sx={{ fontSize: 32, mr: 1.5 }} />
            </Box>
            <Box>
              <Typography variant="h6" noWrap sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                Orest Express
              </Typography>
              <Typography variant="caption" noWrap sx={{ opacity: 0.9, lineHeight: 1 }}>
                Transportation Management System
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ flexGrow: 1 }} />
          
          <IconButton color="inherit" sx={{ mr: 1 }}>
            <Search />
          </IconButton>
          
          <IconButton color="inherit" sx={{ mr: 2 }}>
            <Badge badgeContent={3} color="error">
              <Notifications />
            </Badge>
          </IconButton>
          
          <IconButton color="inherit" onClick={(e) => setAnchorEl(e.currentTarget)}>
            <AccountCircle />
          </IconButton>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
            <MenuItem>My Profile</MenuItem>
            <MenuItem>Account Settings</MenuItem>
            <Divider />
            <MenuItem>Sign Out</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            borderRight: '1px solid',
            borderColor: 'divider',
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto', mt: 2, px: 2 }}>
          <List>
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path
              return (
                <ListItem 
                  button 
                  key={item.text} 
                  component={Link} 
                  to={item.path}
                  sx={{
                    mb: 0.5,
                    borderRadius: 2,
                    bgcolor: isActive ? 'action.selected' : 'transparent',
                    '&:hover': { bgcolor: isActive ? 'action.selected' : 'action.hover' },
                  }}
                >
                  <ListItemIcon sx={{ color: isActive ? 'primary.main' : 'text.secondary', minWidth: 40 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    sx={{ '& .MuiTypography-root': { fontWeight: isActive ? 600 : 400, color: isActive ? 'primary.main' : 'text.primary' }}}
                  />
                </ListItem>
              )
            })}
          </List>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, minHeight: '100vh' }}>
        <Toolbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/fleet" element={<FleetManagement />} />
          <Route path="/drivers" element={<ComingSoon title="Driver Management" />} />
          <Route path="/warehouse" element={<ComingSoon title="Warehouse Operations" />} />
          <Route path="/financial" element={<ComingSoon title="Financial Management" />} />
          <Route path="/maintenance" element={<ComingSoon title="Maintenance & Repairs" />} />
          <Route path="/reports" element={<ComingSoon title="Reports & Analytics" />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Box>
    </Box>
  )
}

function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>('orest')

  return (
    <ThemeContext.Provider value={{ themeMode, setThemeMode }}>
<ThemeProvider theme={themes[themeMode]}>
<CssBaseline />
<BrowserRouter>
<AppContent />
</BrowserRouter>
</ThemeProvider>
</ThemeContext.Provider>
)
}
export default App
