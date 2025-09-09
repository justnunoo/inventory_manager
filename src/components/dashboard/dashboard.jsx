// "use client";

// import { useState } from "react";
// import {
//   AppBar,
//   Toolbar,
//   Typography,
//   Button,
//   Box,
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Paper,
//   Grid,
//   TextField,
//   IconButton,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Chip,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   FormControlLabel,
//   Checkbox,
//   Select,
//   MenuItem,
//   InputLabel,
//   FormControl,
//   useMediaQuery,
//   ListItemSecondaryAction,
//   Snackbar,
//   Alert,
//   Tooltip,
//   Avatar,
//   InputAdornment,
// } from "@mui/material";

// import { useTheme } from "@mui/material/styles";
// import AddIcon from "@mui/icons-material/Add";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import AccountCircleIcon from "@mui/icons-material/AccountCircle";
// import ReceiptIcon from "@mui/icons-material/Receipt";
// import BuildIcon from "@mui/icons-material/Build";
// import NotificationsIcon from "@mui/icons-material/Notifications";
// import HouseIcon from "@mui/icons-material/House";
// import PeopleIcon from "@mui/icons-material/People";
// import AnalyticsIcon from "@mui/icons-material/Analytics";
// import UploadFileIcon from "@mui/icons-material/UploadFile";
// import MenuIcon from "@mui/icons-material/Menu";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
// import { ChatBubble, Dashboard } from "@mui/icons-material";
// import { ChevronRightIcon, SearchIcon } from "lucide-react";
// import LocalMallIcon from "@mui/icons-material/LocalMall";
// import InventoryIcon from "@mui/icons-material/Inventory";
// import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
// import ReportIcon from "@mui/icons-material/Report";

// const navItems = [
//   { label: "Dashboard", icon: <Dashboard /> },
//   { label: "Products", icon: <LocalMallIcon /> },
//   { label: "Inventory", icon: <InventoryIcon /> },
//   { label: "Sales", icon: <MonetizationOnIcon /> },
//   { label: "Report", icon: <ReportIcon /> },
// ];

// // --- Helper TabPanel Component ---
// function TabPanel(props) {
//   const { children, value, index, ...other } = props;
//   return (
//     <div
//       role="tabpanel"
//       hidden={value !== index}
//       id={`dashboard-tabpanel-${index}`}
//       aria-labelledby={`dashboard-tab-${index}`}
//       {...other}
//     >
//       {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
//     </div>
//   );
// }

// export default function DashBoard({ data }) {
//   const [activeTab, setActiveTab] = useState(0);
//   const [isDrawerOpen, setIsDrawerOpen] = useState(false);
//   const [items, setItems] = useState([]);

//   // Dialog states for Add/Edit forms
//   const [openItemDialog, setOpenItemDialog] = useState(false);
//   const [currentItem, setCurrentItem] = useState(null);

//   // Custom confirmation dialog state
//   const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
//   const [dialogAction, setDialogAction] = useState({
//     type: null,
//     payload: null,
//   });

//   // Snackbar state for showing notifications (e.g., successful action)
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success",
//   });

//   const theme = useTheme();
//   const isLargeScreen = useMediaQuery(theme.breakpoints.up("sm"));

//   // --- Utility Functions ---
//   const handleTabChange = (index) => {
//     setActiveTab(index);
//     if (!isLargeScreen) {
//       setIsDrawerOpen(false);
//     }
//   };

//   const toggleDrawer = (open) => (event) => {
//     if (
//       event.type === "keydown" &&
//       (event.key === "Tab" || event.key === "Shift")
//     ) {
//       return;
//     }
//     setIsDrawerOpen(open);
//   };

//   const showSnackbar = (message, severity = "success") => {
//     setSnackbar({ open: true, message, severity });
//   };

//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   // --- General Deletion Confirmation Dialog Handlers ---
//   const handleDeleteAction = (type, id) => {
//     setDialogAction({ type, payload: id });
//     setOpenConfirmDialog(true);
//   };

//   const handleConfirmDelete = async () => {
//     const { type, payload } = dialogAction;

//     // Makes an API call (DELETE)
//     setItems((prev) => prev.filter((item) => item.id !== payload));
//     showSnackbar("Item deleted successfully.");
//   };

//   const handleAddItem = () => {
//     setCurrentItem({});
//     setOpenItemDialog(true);
//   };

//   const handleEditItem = (itemId) => {};

//   const handleSaveItem = async () => {
//     try {
//       //Check if item has already has an ID. If it does, it means we'd just update it(PATCH), otherwise add it as a new item (POST)
//       if (currentItem.id) {
//         //Make API call to update (PATCH)
//         const response = await fetch(`/api/edit-item`, {
//           method: "PATCH",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON
//             .stringify
//             //data to send
//             (),
//         });
//         const data = await response.json();
//         if (!response.ok) throw new Error(data.error || "Error updating item.");

//         setSnackbar("Item updated successfully.");
//       } else {
//         //Make API call to create new item (POST)
//         const response = await fetch(`/api/add-item`, {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON
//             .stringify
//             //data to send
//             (),
//         });

//         const data = await response.json();
//         if (!response.ok) throw new Error(data.error || "Error adding item.");

//         currentItem.id = data.item.id;

//         setItems((prev) => [...prev, data.item]);
//         setSnackbar("Item saved successfully.");
//       }

//       setOpenItemDialog(false);
//     } catch (error) {
//       console.error("Error saving item:", error);
//       showSnackbar("Error saving item.");
//     }
//   };

//   return (
//     <Box
//       className="min-h-screen flex flex-col"
//       sx={{
//         bgcolor: theme.palette.background.paper,
//       }}
//     >
//       <AppBar>
//         <Toolbar>
//           {!isLargeScreen && (
//             <IconButton
//               color="inherit"
//               aria-label="open drawer"
//               edge="start"
//               onClick={toggleDrawer(true)}
//               sx={{
//                 mr: 2,
//               }}
//             >
//               <MenuIcon />
//             </IconButton>
//           )}
//           <Typography
//             variant="h6"
//             component="div"
//             sx={{
//               textAlign: "center",
//             }}
//           >
//             Inventory Management
//           </Typography>
//         </Toolbar>
//       </AppBar>

//       <Box
//         className="flex flex-grow"
//         sx={{
//           mt: {
//             xs: "56px",
//             sm: "64px",
//           },
//         }}
//       >
//         {isLargeScreen && (
//           <Paper
//             component="aside"
//             className="shadow-md"
//             sx={{
//               width: "200px",
//               flexShrink: 0,
//               borderRight: 1,
//               borderColor: "dimgrey",
//               minHeight: "calc(100vh - 64px)",
//               bgcolor: "background.paper",
//             }}
//           >
//             <List>
//               {navItems.map((item, index) => (
//                 <ListItem key={item.label} disablePadding>
//                   <ListItemButton
//                     selected={activeTab === index}
//                     onClick={() => handleTabChange(index)}
//                   >
//                     <ListItemIcon>{item.icon}</ListItemIcon>
//                     <ListItemText primary={item.label} />
//                   </ListItemButton>
//                 </ListItem>
//               ))}
//             </List>
//           </Paper>
//         )}

//         {/* Temporary Drawer (Collapsible Sidebar) for small screens */}
//         <Drawer
//           anchor="left"
//           open={isDrawerOpen}
//           onClose={toggleDrawer(false)}
//           ModalProps={{
//             keepMounted: true,
//           }}
//           sx={{
//             display: { xs: "block", sm: "none" },
//             "& .MuiDrawer-paper": { boxSizing: "border-box", width: "240px" },
//           }}
//         >
//           <Box
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "flex-end",
//               p: "1",
//               ...theme.mixins.toolbar,
//             }}
//           >
//             <IconButton onClick={toggleDrawer(false)}>
//               <ChevronLeftIcon />
//             </IconButton>
//           </Box>
//           <List>
//             {navItems.map((item, index) => (
//               <ListItem key={item.label} disablePadding>
//                 <ListItemButton
//                   selected={activeTab === index}
//                   onClick={() => handleTabChange(index)}
//                 >
//                   <ListItemIcon>{item.icon}</ListItemIcon>
//                   <ListItemText primary={item.label} />
//                 </ListItemButton>
//               </ListItem>
//             ))}
//           </List>
//         </Drawer>

//         <Box className="flex-grow p-4 md:p-6 lg:p-8 overflow-auto">
//           <TabPanel value={activeTab} index={0}>
//             <Box>
//               <Grid container spacing={4}>
//                 <Grid size={{ xs: 12, sm: 6, md: 3 }}>
//                   <Paper elevation={2} className="p-4 rounded-2xl shadow-md">
//                     <Typography variant="subtitle1">Total Products</Typography>
//                     <Typography className="text-2xl font-bold">9</Typography>
//                   </Paper>
//                 </Grid>
//               </Grid>
//             </Box>
//           </TabPanel>
//           <TabPanel value={activeTab} index={1}>
//             <Box>
//               <Typography variant="h5">Products</Typography>
//             </Box>
//           </TabPanel>
//           <TabPanel value={activeTab} index={2}>
//             <Box>
//               <Typography variant="h5">Inventory</Typography>
//             </Box>
//           </TabPanel>
//           <TabPanel value={activeTab} index={3}>
//             <Box>
//               <Typography variant="h5">Sales</Typography>
//             </Box>
//           </TabPanel>
//           <TabPanel value={activeTab} index={4}>
//             <Box>
//               <Typography variant="h5">Report</Typography>
//             </Box>
//           </TabPanel>
//         </Box>
//       </Box>
//     </Box>
//   );
// }

"use client";

import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Grid,
  TextField,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  Checkbox,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  useMediaQuery,
  ListItemSecondaryAction,
  Snackbar,
  Alert,
  Tooltip,
  Avatar,
  InputAdornment,
  Card,
  CardContent,
  LinearProgress,
  Tabs,
  Tab,
  Badge,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BuildIcon from "@mui/icons-material/Build";
import NotificationsIcon from "@mui/icons-material/Notifications";
import HouseIcon from "@mui/icons-material/House";
import PeopleIcon from "@mui/icons-material/People";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { ChatBubble, Dashboard } from "@mui/icons-material";
import LocalMallIcon from "@mui/icons-material/LocalMall";
import InventoryIcon from "@mui/icons-material/Inventory";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import ReportIcon from "@mui/icons-material/Report";
import SearchIcon from "@mui/icons-material/Search";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import WarningIcon from "@mui/icons-material/Warning";
import CategoryIcon from "@mui/icons-material/Category";
import FilterListIcon from "@mui/icons-material/FilterList";
import MoreVertIcon from "@mui/icons-material/MoreVert";

// Sample data
const sampleProducts = [
  {
    id: 1,
    name: "Cotton Fabric - Blue",
    sku: "CTN-BLUE-001",
    category: "Fabric",
    stock: 45,
    price: 12.99,
    status: "In Stock",
    variations: ["Blue", "Red", "Green"],
  },
  {
    id: 2,
    name: "Sewing Thread - Black",
    sku: "THD-BLK-002",
    category: "Thread",
    stock: 12,
    price: 4.5,
    status: "Low Stock",
    variations: ["Black", "White"],
  },
  {
    id: 3,
    name: "Zippers - 12 inch",
    sku: "ZIP-12-003",
    category: "Accessories",
    stock: 86,
    price: 2.25,
    status: "In Stock",
    variations: ["12 inch", "8 inch"],
  },
  {
    id: 4,
    name: "Measuring Tape",
    sku: "MTP-004",
    category: "Tools",
    stock: 5,
    price: 8.75,
    status: "Out of Stock",
    variations: [],
  },
  {
    id: 5,
    name: "Sewing Needles Set",
    sku: "NDL-SET-005",
    category: "Tools",
    stock: 32,
    price: 6.99,
    status: "In Stock",
    variations: ["Assorted Sizes"],
  },
  {
    id: 6,
    name: "Pattern Paper",
    sku: "PAP-PTN-006",
    category: "Supplies",
    stock: 18,
    price: 14.5,
    status: "In Stock",
    variations: ["Large Roll", "Small Sheets"],
  },
];

const sampleSales = [
  {
    id: 1,
    product: "Cotton Fabric - Blue",
    quantity: 3,
    amount: 38.97,
    date: "2023-10-15",
    customer: "Jane Smith",
  },
  {
    id: 2,
    product: "Sewing Thread - Black",
    quantity: 5,
    amount: 22.5,
    date: "2023-10-14",
    customer: "John Doe",
  },
  {
    id: 3,
    product: "Zippers - 12 inch",
    quantity: 10,
    amount: 22.5,
    date: "2023-10-14",
    customer: "Sarah Johnson",
  },
  {
    id: 4,
    product: "Sewing Needles Set",
    quantity: 2,
    amount: 13.98,
    date: "2023-10-13",
    customer: "Mike Brown",
  },
];

const navItems = [
  { label: "Dashboard", icon: <Dashboard /> },
  { label: "Products", icon: <LocalMallIcon /> },
  { label: "Inventory", icon: <InventoryIcon /> },
  { label: "Sales", icon: <MonetizationOnIcon /> },
  { label: "Reports", icon: <ReportIcon /> },
];

// Helper TabPanel Component
function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`dashboard-tabpanel-${index}`}
      aria-labelledby={`dashboard-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default function DashBoard() {
  const [activeTab, setActiveTab] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [products, setProducts] = useState(sampleProducts);
  const [sales, setSales] = useState(sampleSales);
  const [searchQuery, setSearchQuery] = useState("");

  // Dialog states for Add/Edit forms
  const [openItemDialog, setOpenItemDialog] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);

  // Custom confirmation dialog state
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const [dialogAction, setDialogAction] = useState({
    type: null,
    payload: null,
  });

  // Snackbar state for showing notifications
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("md"));

  // Utility Functions
  const handleTabChange = (index) => {
    setActiveTab(index);
    if (!isLargeScreen) {
      setIsDrawerOpen(false);
    }
  };

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setIsDrawerOpen(open);
  };

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // General Deletion Confirmation Dialog Handlers
  const handleDeleteAction = (type, id) => {
    setDialogAction({ type, payload: id });
    setOpenConfirmDialog(true);
  };

  const handleConfirmDelete = async () => {
    const { type, payload } = dialogAction;

    if (type === "product") {
      setProducts(products.filter((item) => item.id !== payload));
      showSnackbar("Product deleted successfully.");
    } else if (type === "sale") {
      setSales(sales.filter((item) => item.id !== payload));
      showSnackbar("Sale record deleted successfully.");
    }

    setOpenConfirmDialog(false);
  };

  const handleAddItem = () => {
    setCurrentItem({
      name: "",
      category: "Fabric",
      stock: 0,
      price: 0,
      variations: [],
    });
    setOpenItemDialog(true);
  };

  const handleEditItem = (item) => {
    setCurrentItem({ ...item });
    setOpenItemDialog(true);
  };

  const handleSaveItem = async () => {
    try {
      if (currentItem.id) {
        // Update existing product
        setProducts(
          products.map((p) => (p.id === currentItem.id ? currentItem : p))
        );
        showSnackbar("Product updated successfully.");
      } else {
        // Add new product
        const newProduct = {
          ...currentItem,
          id: Math.max(...products.map((p) => p.id)) + 1,
          sku: `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
          status:
            currentItem.stock > 10
              ? "In Stock"
              : currentItem.stock > 0
              ? "Low Stock"
              : "Out of Stock",
        };
        setProducts([...products, newProduct]);
        showSnackbar("Product added successfully.");
      }

      setOpenItemDialog(false);
    } catch (error) {
      console.error("Error saving product:", error);
      showSnackbar("Error saving product.", "error");
    }
  };

  const handleRecordSale = (productId, quantity) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const sale = {
      id: Math.max(...sales.map((s) => s.id)) + 1,
      product: product.name,
      quantity: quantity,
      amount: product.price * quantity,
      date: new Date().toISOString().split("T")[0],
      customer: "Walk-in Customer",
    };

    // Update product stock
    const updatedProducts = products.map((p) => {
      if (p.id === productId) {
        const newStock = p.stock - quantity;
        return {
          ...p,
          stock: newStock,
          status:
            newStock > 10
              ? "In Stock"
              : newStock > 0
              ? "Low Stock"
              : "Out of Stock",
        };
      }
      return p;
    });

    setProducts(updatedProducts);
    setSales([sale, ...sales]);
    showSnackbar("Sale recorded successfully.");
  };

  // Filter products based on search query
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate stats
  const totalProducts = products.length;
  const lowStockItems = products.filter((p) => p.status === "Low Stock").length;
  const outOfStockItems = products.filter(
    (p) => p.status === "Out of Stock"
  ).length;
  const totalInventoryValue = products.reduce(
    (sum, product) => sum + product.stock * product.price,
    0
  );
  const totalSalesValue = sales.reduce((sum, sale) => sum + sale.amount, 0);

  return (
    <Box
      className="min-h-screen flex flex-col"
      sx={{
        bgcolor: theme.palette.grey[100],
      }}
    >
      <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1 }}>
        <Toolbar>
          {!isLargeScreen && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={toggleDrawer(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            FabricCraft Inventory
          </Typography>
          <IconButton color="inherit">
            <Badge badgeContent={3} color="secondary">
              <NotificationsIcon />
            </Badge>
          </IconButton>
          <IconButton color="inherit">
            <AccountCircleIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box
        className="flex flex-grow"
        sx={{
          mt: "64px",
        }}
      >
        {isLargeScreen && (
          <Paper
            component="aside"
            sx={{
              width: 240,
              flexShrink: 0,
              borderRight: 1,
              borderColor: "divider",
              minHeight: "calc(100vh - 64px)",
              bgcolor: "background.paper",
              borderRadius: 0,
            }}
          >
            <List>
              {navItems.map((item, index) => (
                <ListItem key={item.label} disablePadding>
                  <ListItemButton
                    selected={activeTab === index}
                    onClick={() => handleTabChange(index)}
                  >
                    <ListItemIcon
                      sx={{
                        color: activeTab === index ? "primary.main" : "inherit",
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Paper>
        )}

        {/* Temporary Drawer for small screens */}
        <Drawer
          anchor="left"
          open={isDrawerOpen}
          onClose={toggleDrawer(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: 240 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              p: 1,
              ...theme.mixins.toolbar,
            }}
          >
            <IconButton onClick={toggleDrawer(false)}>
              <ChevronLeftIcon />
            </IconButton>
          </Box>
          <List>
            {navItems.map((item, index) => (
              <ListItem key={item.label} disablePadding>
                <ListItemButton
                  selected={activeTab === index}
                  onClick={() => handleTabChange(index)}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Drawer>

        <Box className="flex-grow p-4 overflow-auto">
          <TabPanel value={activeTab} index={0}>
            {/* Dashboard Content */}
            <Typography variant="h4" gutterBottom>
              Inventory Dashboard
            </Typography>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid size={{ xs: 12, sm: 6, md: 2 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <CategoryIcon
                        color="primary"
                        sx={{ fontSize: 40, mr: 2 }}
                      />
                      <Box>
                        <Typography color="textSecondary" gutterBottom>
                          Total Products
                        </Typography>
                        <Typography variant="h5">{totalProducts}</Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <WarningIcon
                        color="warning"
                        sx={{ fontSize: 40, mr: 2 }}
                      />
                      <Box>
                        <Typography color="textSecondary" gutterBottom>
                          Low Stock
                        </Typography>
                        <Typography variant="h5">{lowStockItems}</Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <ReportIcon color="error" sx={{ fontSize: 40, mr: 2 }} />
                      <Box>
                        <Typography color="textSecondary" gutterBottom>
                          Out of Stock
                        </Typography>
                        <Typography variant="h5">{outOfStockItems}</Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <MonetizationOnIcon
                        color="success"
                        sx={{ fontSize: 40, mr: 2 }}
                      />
                      <Box>
                        <Typography color="textSecondary" gutterBottom>
                          Inventory Value
                        </Typography>
                        <Typography variant="h5">
                          ${totalInventoryValue.toFixed(2)}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Recent Sales & Low Stock Items */}
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 8 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Recent Sales
                    </Typography>
                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Product</TableCell>
                            <TableCell>Customer</TableCell>
                            <TableCell align="right">Qty</TableCell>
                            <TableCell align="right">Amount</TableCell>
                            <TableCell>Date</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {sales.slice(0, 5).map((sale) => (
                            <TableRow key={sale.id}>
                              <TableCell>{sale.product}</TableCell>
                              <TableCell>{sale.customer}</TableCell>
                              <TableCell align="right">
                                {sale.quantity}
                              </TableCell>
                              <TableCell align="right">
                                ${sale.amount.toFixed(2)}
                              </TableCell>
                              <TableCell>{sale.date}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Low Stock Alert
                    </Typography>
                    <List>
                      {products
                        .filter(
                          (p) =>
                            p.status === "Low Stock" ||
                            p.status === "Out of Stock"
                        )
                        .slice(0, 4)
                        .map((product) => (
                          <ListItem key={product.id} divider>
                            <ListItemText
                              primary={product.name}
                              secondary={`Only ${product.stock} left`}
                            />
                            <ListItemSecondaryAction>
                              <IconButton
                                edge="end"
                                onClick={() => handleEditItem(product)}
                              >
                                <EditIcon />
                              </IconButton>
                            </ListItemSecondaryAction>
                          </ListItem>
                        ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          <TabPanel value={activeTab} index={1}>
            {/* Products Content */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Typography variant="h4">Products</Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddItem}
              >
                Add Product
              </Button>
            </Box>

            <Paper sx={{ p: 2, mb: 2 }}>
              <TextField
                fullWidth
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Paper>

            <TableContainer component={Paper} elevation={3}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Product</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell align="right">Stock</TableCell>
                    <TableCell align="right">Price</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Avatar sx={{ bgcolor: "primary.main", mr: 2 }}>
                            <LocalMallIcon />
                          </Avatar>
                          <Box>
                            <Typography variant="body1">
                              {product.name}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              {product.sku}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell align="right">{product.stock}</TableCell>
                      <TableCell align="right">
                        ${product.price.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={product.status}
                          color={
                            product.status === "In Stock"
                              ? "success"
                              : product.status === "Low Stock"
                              ? "warning"
                              : "error"
                          }
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <IconButton
                          size="small"
                          onClick={() => handleEditItem(product)}
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleDeleteAction("product", product.id)
                          }
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          <TabPanel value={activeTab} index={2}>
            {/* Inventory Content */}
            <Typography variant="h4" gutterBottom>
              Inventory Management
            </Typography>
            <Typography variant="body1" color="textSecondary" paragraph>
              Track and manage your inventory levels, set reorder points, and
              receive alerts when stock is low.
            </Typography>

            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Stock Overview
              </Typography>
              <Grid container spacing={3}>
                {products.map((product) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="h6">{product.name}</Typography>
                        <Typography color="textSecondary" gutterBottom>
                          {product.sku}
                        </Typography>
                        <Box
                          sx={{ display: "flex", alignItems: "center", mb: 1 }}
                        >
                          <Typography variant="body2" sx={{ mr: 1 }}>
                            Stock:
                          </Typography>
                          <Typography fontWeight="bold">
                            {product.stock} units
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={Math.min(100, (product.stock / 100) * 100)}
                          color={
                            product.status === "In Stock"
                              ? "success"
                              : product.status === "Low Stock"
                              ? "warning"
                              : "error"
                          }
                          sx={{ height: 8, borderRadius: 4 }}
                        />
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            mt: 2,
                          }}
                        >
                          <Button
                            size="small"
                            onClick={() => handleEditItem(product)}
                          >
                            Adjust Stock
                          </Button>
                          <Chip
                            label={product.status}
                            color={
                              product.status === "In Stock"
                                ? "success"
                                : product.status === "Low Stock"
                                ? "warning"
                                : "error"
                            }
                            size="small"
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </TabPanel>

          <TabPanel value={activeTab} index={3}>
            {/* Sales Content */}
            <Typography variant="h4" gutterBottom>
              Sales Records
            </Typography>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 8 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Recent Sales
                    </Typography>
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell>Date</TableCell>
                            <TableCell>Product</TableCell>
                            <TableCell align="right">Quantity</TableCell>
                            <TableCell align="right">Amount</TableCell>
                            <TableCell>Customer</TableCell>
                            <TableCell>Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {sales.map((sale) => (
                            <TableRow key={sale.id}>
                              <TableCell>{sale.date}</TableCell>
                              <TableCell>{sale.product}</TableCell>
                              <TableCell align="right">
                                {sale.quantity}
                              </TableCell>
                              <TableCell align="right">
                                ${sale.amount.toFixed(2)}
                              </TableCell>
                              <TableCell>{sale.customer}</TableCell>
                              <TableCell>
                                <IconButton size="small">
                                  <VisibilityIcon />
                                </IconButton>
                                <IconButton
                                  size="small"
                                  onClick={() =>
                                    handleDeleteAction("sale", sale.id)
                                  }
                                >
                                  <DeleteIcon />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <Card elevation={3} sx={{ mb: 3 }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Record New Sale
                    </Typography>
                    <FormControl fullWidth sx={{ mb: 2 }}>
                      <InputLabel>Select Product</InputLabel>
                      <Select label="Select Product" defaultValue="">
                        {products.map((product) => (
                          <MenuItem key={product.id} value={product.id}>
                            {product.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <TextField
                      fullWidth
                      label="Quantity"
                      type="number"
                      sx={{ mb: 2 }}
                    />
                    <TextField
                      fullWidth
                      label="Customer (Optional)"
                      sx={{ mb: 2 }}
                    />
                    <Button variant="contained" fullWidth>
                      Record Sale
                    </Button>
                  </CardContent>
                </Card>

                <Card elevation={3}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Sales Summary
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mb: 1,
                      }}
                    >
                      <Typography>Total Sales:</Typography>
                      <Typography fontWeight="bold">
                        ${totalSalesValue.toFixed(2)}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mb: 1,
                      }}
                    >
                      <Typography>Transactions:</Typography>
                      <Typography fontWeight="bold">{sales.length}</Typography>
                    </Box>
                    <Box
                      sx={{ display: "flex", justifyContent: "space-between" }}
                    >
                      <Typography>Average Sale:</Typography>
                      <Typography fontWeight="bold">
                        ${(totalSalesValue / sales.length).toFixed(2)}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          <TabPanel value={activeTab} index={4}>
            {/* Reports Content */}
            <Typography variant="h4" gutterBottom>
              Reports & Analytics
            </Typography>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Inventory Value by Category
                    </Typography>
                    <Box
                      sx={{
                        height: 300,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography color="textSecondary">
                        Chart placeholder: Inventory value by category
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Sales Trends
                    </Typography>
                    <Box
                      sx={{
                        height: 300,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Typography color="textSecondary">
                        Chart placeholder: Sales trends over time
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Stock Movement Report
                    </Typography>
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell>Product</TableCell>
                            <TableCell>Category</TableCell>
                            <TableCell align="right">Starting Stock</TableCell>
                            <TableCell align="right">Stock In</TableCell>
                            <TableCell align="right">Stock Out</TableCell>
                            <TableCell align="right">Current Stock</TableCell>
                            <TableCell align="right">Change</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {products.map((product) => (
                            <TableRow key={product.id}>
                              <TableCell>{product.name}</TableCell>
                              <TableCell>{product.category}</TableCell>
                              <TableCell align="right">
                                {product.stock + 10}
                              </TableCell>
                              <TableCell align="right">10</TableCell>
                              <TableCell align="right">5</TableCell>
                              <TableCell align="right">
                                {product.stock}
                              </TableCell>
                              <TableCell align="right">
                                <Chip
                                  label={`${(
                                    ((product.stock - (product.stock + 5)) /
                                      (product.stock + 5)) *
                                    100
                                  ).toFixed(1)}%`}
                                  color={
                                    product.stock < product.stock + 5
                                      ? "error"
                                      : "success"
                                  }
                                  size="small"
                                />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>
        </Box>
      </Box>

      {/* Add/Edit Product Dialog */}
      <Dialog
        open={openItemDialog}
        onClose={() => setOpenItemDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {currentItem?.id ? "Edit Product" : "Add New Product"}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <TextField
              autoFocus
              margin="dense"
              label="Product Name"
              fullWidth
              variant="outlined"
              value={currentItem?.name || ""}
              onChange={(e) =>
                setCurrentItem({ ...currentItem, name: e.target.value })
              }
            />
            <FormControl fullWidth margin="dense">
              <InputLabel>Category</InputLabel>
              <Select
                value={currentItem?.category || ""}
                label="Category"
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, category: e.target.value })
                }
              >
                <MenuItem value="Fabric">Fabric</MenuItem>
                <MenuItem value="Thread">Thread</MenuItem>
                <MenuItem value="Accessories">Accessories</MenuItem>
                <MenuItem value="Tools">Tools</MenuItem>
                <MenuItem value="Supplies">Supplies</MenuItem>
              </Select>
            </FormControl>
            <TextField
              margin="dense"
              label="Stock Quantity"
              type="number"
              fullWidth
              variant="outlined"
              value={currentItem?.stock || ""}
              onChange={(e) =>
                setCurrentItem({
                  ...currentItem,
                  stock: parseInt(e.target.value),
                })
              }
            />
            <TextField
              margin="dense"
              label="Price"
              type="number"
              fullWidth
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">$</InputAdornment>
                ),
              }}
              value={currentItem?.price || ""}
              onChange={(e) =>
                setCurrentItem({
                  ...currentItem,
                  price: parseFloat(e.target.value),
                })
              }
            />
            <TextField
              margin="dense"
              label="Variations (comma separated)"
              fullWidth
              variant="outlined"
              value={currentItem?.variations?.join(", ") || ""}
              onChange={(e) =>
                setCurrentItem({
                  ...currentItem,
                  variations: e.target.value.split(",").map((v) => v.trim()),
                })
              }
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenItemDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveItem} variant="contained">
            {currentItem?.id ? "Update" : "Add"} Product
          </Button>
        </DialogActions>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog
        open={openConfirmDialog}
        onClose={() => setOpenConfirmDialog(false)}
      >
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this item? This action cannot be
            undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirmDialog(false)}>Cancel</Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
