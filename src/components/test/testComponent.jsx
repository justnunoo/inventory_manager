"use client";

import { useState, useEffect, Fragment } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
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
  CircularProgress,
  Autocomplete,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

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
import { UtilityPole } from "lucide-react";
import ThemeToggle from "../themeToggle/themeToggle";
import { UnitTypes } from "@prisma/client";

// Navigation items
const navItems = [
  { label: "Dashboard", icon: <Dashboard /> },
  { label: "Products", icon: <LocalMallIcon /> },
  { label: "Inventory", icon: <InventoryIcon /> },
  { label: "Sales", icon: <MonetizationOnIcon /> },
  { label: "Reports", icon: <ReportIcon /> },
  { label: "Utils", icon: <BuildIcon /> },
];

const UnitOptions = Object.values(UnitTypes);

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
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [suppliers, setSuppliers] = useState([]);
  const [stockLevels, setStockLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const [tempSubCategories, setTempSubCategories] = useState([]);

  // Dialog states
  const [openProductDialog, setOpenProductDialog] = useState(false);
  const [openSaleDialog, setOpenSaleDialog] = useState(false);
  const [openAdjustmentDialog, setOpenAdjustmentDialog] = useState(false);
  const [openCategoryDialog, setOpenCategoryDialog] = useState(false);
  const [openSubcategoryDialog, setOpenSubcategoryDialog] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [currentSale, setCurrentSale] = useState({
    items: [{ productId: "", sku: "", quantity: 1, unit: "Yards" }],
  });

  // Confirmation dialog state
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const [dialogAction, setDialogAction] = useState({
    type: null,
    payload: null,
  });

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const theme = useTheme();
  const isDarkMode = theme.palette.mode === "dark";
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("md"));

  // Fetch data on component mount
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      // In a real app, these would be API calls to your backend
      // const productsData = await fetch("/api/products/get-products").then(
      //   (res) => res.json()
      // );
      // const salesData = await fetch("/api/sales/get-sales").then((res) =>
      //   res.json()
      // );
      // const categoriesData = await fetch("/api/categories/get-categories").then(
      //   (res) => res.json()
      // );
      // const subCategoriesData = await fetch(
      //   "/api/subCategories/get-subCategories"
      // ).then((res) => res.json());

      // const suppliersData = await fetch("/api/suppliers/get-suppliers").then(
      //   (res) => res.json()
      // );
      // const stockLevelsData = await fetch("/api/stock-levels").then((res) =>
      //   res.json()
      // );

      const [productsData, salesData, categoriesData, subCategoriesData] =
        await Promise.all([
          fetch("/api/products/get-products").then((res) => res.json()),
          fetch("/api/sales/get-sales").then((res) => res.json()),
          fetch("/api/categories/get-categories").then((res) => res.json()),
          fetch("/api/subCategories/get-subCategories").then((res) =>
            res.json()
          ),
        ]);

      // const response = await fetch("/api/get-data");

      // const data = response.json();

      // if (!response.ok) throw new Error(data.error || "Error retrieving data");

      // setProducts(data.products || []);
      // setSales(data.sales || []);
      // setCategories(data.categories || []);
      // setSubCategories(data.subCategories || []);
      // setTempSubCategories(data.subCategories || []);
      // setSuppliers(suppliersData);
      // setStockLevels(stockLevelsData);

      setProducts(productsData || []);
      setCategories(categoriesData || []);
      setSubCategories(subCategoriesData || []);
      setSales(salesData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      showSnackbar("Error loading data", "error");
    } finally {
      setLoading(false);
    }
  };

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

  // Product Management
  const handleAddProduct = () => {
    setCurrentProduct({
      name: "",
      sku: "",
      categoryId: "",
      subCategoryId: "",
      description: "",
      stock: "",
      price: "",
      unit: "",
      active: true,
    });
    setOpenProductDialog(true);
  };

  const handleEditProduct = (product) => {
    setCurrentProduct({ ...product });
    setOpenProductDialog(true);
  };

  const handleSaveProduct = async () => {
    try {
      const method = currentProduct.id ? "PATCH" : "POST";
      const url = currentProduct.id
        ? `/api/products/edit-product/${currentProduct.id}`
        : "/api/products/save-product";

      console.log("Payload:", currentProduct);
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(currentProduct),
      });

      if (!response.ok) throw new Error("Failed to save product");

      const savedProduct = await response.json();

      if (currentProduct.id) {
        setProducts(
          products?.map((p) => (p.id === savedProduct.id ? savedProduct : p))
        );
        showSnackbar("Product updated successfully");
      } else {
        setProducts([...products, savedProduct]);
        showSnackbar("Product added successfully");
      }

      setOpenProductDialog(false);
    } catch (error) {
      console.error("Error saving product:", error);
      showSnackbar("Error saving product", "error");
    }
  };

  const handleDeleteProduct = (productId) => {
    setDialogAction({ type: "product", payload: productId });
    setOpenConfirmDialog(true);
  };

  const handleConfirmDelete = async () => {
    const { type, payload } = dialogAction;

    try {
      if (type === "product") {
        const response = await fetch(
          `/api/products/delete-product/${payload}`,
          {
            method: "DELETE",
          }
        );

        if (!response.ok) throw new Error("Failed to delete product");

        setProducts(products?.filter((p) => p.id !== payload));
        showSnackbar("Product deleted successfully");
      } else if (type === "sale") {
        const response = await fetch(`/api/sales/delete-sale/${payload}`, {
          method: "DELETE",
        });

        if (!response.ok) throw new Error("Failed to delete sale");

        setSales(sales?.filter((s) => s.id !== payload));
        showSnackbar("Sale record deleted successfully");
      } else if (type === "category") {
        const response = await fetch(
          `/api/categories/delete-category/${payload}`,
          {
            method: "DELETE",
          }
        );

        if (!response.ok) throw new Error("Failed to delete category");

        setCategories(categories?.filter((c) => c.id !== payload));
        showSnackbar("Category deleted successfully");
      } else if (type === "subcategory") {
        const response = await fetch(
          `/api/subCategories/delete-subCategory/${payload}`,
          {
            method: "DELETE",
          }
        );

        if (!response.ok) throw new Error("Failed to delete subcategory");

        setSubCategories(subCategories?.filter((s) => s.id !== payload));
        showSnackbar("Subcategory deleted successfully");
      }
    } catch (error) {
      console.error("Error deleting:", error);
      showSnackbar("Error deleting item", "error");
    } finally {
      setOpenConfirmDialog(false);
    }
  };

  // Sales Management
  const handleAddSale = () => {
    setCurrentSale({
      items: [{ productId: "", sku: "", quantity: 1, unit: "Yards" }],
    });
    setOpenSaleDialog(true);
  };

  const handleSaveSale = async () => {
    try {
      const response = await fetch("/api/sales/save-sale", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(currentSale),
      });

      if (!response.ok) throw new Error("Failed to record sale");

      const savedSale = await response.json();
      setSales([savedSale, ...sales]);

      // Update product stock levels
      const updatedProducts = await fetch("/api/products/get-products").then(
        (res) => res.json()
      );
      setProducts(updatedProducts);

      showSnackbar("Sale recorded successfully");
      setOpenSaleDialog(false);
    } catch (error) {
      console.error("Error recording sale:", error);
      showSnackbar("Error recording sale", "error");
    }

    console.log("Sale Payload:", currentSale);
  };

  const handleAddSaleItem = () => {
    setCurrentSale({
      ...currentSale,
      items: [
        ...currentSale.items,
        { productId: "", sku: "", quantity: 1, unit: "Yards" },
      ],
    });
  };

  const handleRemoveSaleItem = (index) => {
    if (currentSale?.items.length <= 1) return;

    setCurrentSale({
      ...currentSale,
      items: currentSale.items?.filter((_, i) => i !== index),
    });
  };

  // const handleSaleItemChange = (index, field, value) => {
  //   const updatedItems = [...currentSale.items];
  //   updatedItems[index] = { ...updatedItems[index], [field]: value };

  //   // If product changed, update unit price
  //   if (field === "productId") {
  //     const product = products.find((p) => p.id === value);
  //     if (product && product.prices && product.prices.length > 0) {
  //       updatedItems[index].unitPrice = product.prices[0].amount;
  //     }
  //   }

  //   setCurrentSale({
  //     ...currentSale,
  //     items: updatedItems,
  //   });
  // };

  const handleSaleItemChange = (index, field, value) => {
    const updatedItems = [...currentSale.items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    setCurrentSale({ ...currentSale, items: updatedItems });
  };

  // Stock Adjustment
  const handleAdjustStock = (productId, adjustment) => {
    setCurrentProduct(products?.find((p) => p.id === productId));
    setOpenAdjustmentDialog(true);
  };

  const handleSaveAdjustment = async () => {
    try {
      const response = await fetch("/api/stock-adjustments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: currentProduct.id,
          quantity: currentProduct.stockAdjustment,
          reason: "ADJUSTMENT",
          note: "Manual adjustment from dashboard",
        }),
      });

      if (!response.ok) throw new Error("Failed to adjust stock");

      // Refresh products to get updated stock levels
      const updatedProducts = await fetch("/api/products").then((res) =>
        res.json()
      );
      setProducts(updatedProducts);

      showSnackbar("Stock adjusted successfully");
      setOpenAdjustmentDialog(false);
    } catch (error) {
      console.error("Error adjusting stock:", error);
      showSnackbar("Error adjusting stock", "error");
    }
  };

  // Filter products based on search query
  const filteredProducts = products?.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.category &&
        product.category.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Calculate stats
  const totalProducts = products?.length;
  const lowStockItems = products?.filter((p) => {
    const stockLevel = stockLevels?.find((sl) => sl.productId === p.id);
    return stockLevel && stockLevel.quantity <= (stockLevel.reorderPoint || 10);
  })?.length;

  const outOfStockItems = products?.filter((p) => {
    const stockLevel = stockLevels?.find((sl) => sl.productId === p.id);
    return stockLevel && stockLevel.quantity <= 0;
  })?.length;

  const totalInventoryValue = products?.reduce((sum, product) => {
    const stockLevel = stockLevels?.find((sl) => sl.productId === product.id);
    const currentPrice =
      product?.prices && product?.prices.length > 0
        ? product?.prices[0].amount
        : 0;
    const quantity = stockLevel ? stockLevel.quantity : 0;
    return sum + quantity * currentPrice;
  }, 0);

  const totalSalesValue = sales?.reduce(
    (sum, sale) => sum + parseFloat(sale.total || 0),
    0
  );

  const handleAddCategory = () => {
    setCurrentCategory({
      name: "",
    });
    setOpenCategoryDialog(true);
  };

  const handleAddSubcategory = () => {
    setCurrentCategory({
      name: "",
      categoryId: categories[0]?.id || "",
    });
    setOpenSubcategoryDialog(true);
  };

  const handleEditCategory = (category) => {
    setCurrentCategory({ ...category });
    setOpenCategoryDialog(true);
  };

  const handleEditSubcategory = (subcategory) => {
    setCurrentCategory({ ...subcategory });
    setOpenSubcategoryDialog(true);
  };

  const handleSaveCategory = async () => {
    try {
      const method = currentCategory.id ? "PUT" : "POST";
      const url = currentCategory.id
        ? `/api/categories/edit-category/${currentCategory.id}`
        : "/api/categories/save-category";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(currentCategory),
      });

      if (!response.ok) throw new Error("Failed to save category");

      const savedCategory = await response.json();

      if (currentCategory.id) {
        setCategories(
          categories?.map((c) =>
            c.id === savedCategory.id ? savedCategory : c
          )
        );
        showSnackbar("Category updated successfully");
      } else {
        setCategories([...categories, savedCategory]);
        showSnackbar("Category added successfully");
      }

      setOpenCategoryDialog(false);
    } catch (error) {
      console.error("Error saving category:", error);
      showSnackbar("Error saving category", "error");
    }
  };

  const handleSaveSubcategory = async () => {
    try {
      const method = currentCategory.id ? "PATCH" : "POST";
      const url = currentCategory.id
        ? `/api/subCategories/edit-subCategory/${currentCategory.id}`
        : "/api/subCategories/save-subCategory";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: currentCategory.name,
          categoryId: currentCategory.categoryId,
        }),
      });

      if (!response.ok) throw new Error("Failed to save subcategory");

      const savedSubcategory = await response.json();

      if (currentCategory.id) {
        setSubCategories(
          subCategories?.map((s) =>
            s.id === savedSubcategory.id ? savedSubcategory : s
          )
        );
        showSnackbar("Subcategory updated successfully");
      } else {
        setSubCategories([...subCategories, savedSubcategory]);
        showSnackbar("Subcategory added successfully");
      }

      setOpenSubcategoryDialog(false);
    } catch (error) {
      console.error("Error saving subcategory:", error);
      showSnackbar("Error saving subcategory", "error");
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    setDialogAction({ type: "category", payload: categoryId });
    setOpenConfirmDialog(true);
  };

  const handleDeleteSubcategory = async (subcategoryId) => {
    setDialogAction({ type: "subcategory", payload: subcategoryId });
    setOpenConfirmDialog(true);
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      className="min-h-screen flex flex-col"
      sx={{
        bgcolor: theme.palette.background.default,
      }}
    >
      <AppBar
        position="fixed"
        className="backdrop-blur-md shadow-md"
        sx={{
          backgroundColor: theme.palette.primary.main,
        }}
      >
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
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, color: theme.palette.text.primary }}
          >
            FabricCraft Inventory
          </Typography>
          <ThemeToggle />
          <IconButton color={theme.palette.primary.main}>
            <Badge badgeContent={3} color="secondary">
              <NotificationsIcon color={isDarkMode ? "success" : "secondary"} />
            </Badge>
          </IconButton>
          <IconButton color={theme.palette.primary.main}>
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
              // bgcolor: "background.paper",
              bgcolor: theme.palette.background.paper,
              borderRadius: 0,
            }}
          >
            <List>
              {navItems?.map((item, index) => (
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
            {navItems?.map((item, index) => (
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
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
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
                          ${totalInventoryValue?.toFixed(2)}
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
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      mb={2}
                    >
                      <Typography variant="h6">Recent Sales</Typography>
                      <Button size="small" onClick={handleAddSale}>
                        New Sale
                      </Button>
                    </Box>
                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Date</TableCell>
                            <TableCell>Code</TableCell>
                            <TableCell align="right">Amount</TableCell>
                            <TableCell>Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {sales?.slice(0, 5)?.map((sale) => (
                            <TableRow key={sale.id}>
                              <TableCell>
                                {new Date(sale.date).toLocaleDateString()}
                              </TableCell>
                              <TableCell>{sale.code}</TableCell>
                              <TableCell align="right">
                                ${sale?.total}
                              </TableCell>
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
                <Card elevation={3}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Low Stock Alert
                    </Typography>
                    <List>
                      {products
                        ?.filter((product) => {
                          const stockLevel = stockLevels?.find(
                            (sl) => sl.productId === product.id
                          );
                          return (
                            stockLevel &&
                            stockLevel.quantity <=
                              (stockLevel.reorderPoint || 10)
                          );
                        })
                        ?.slice(0, 4)
                        ?.map((product) => {
                          const stockLevel = stockLevels?.find(
                            (sl) => sl.productId === product.id
                          );
                          return (
                            <ListItem key={product.id} divider>
                              <ListItemText
                                primary={product.name}
                                secondary={`Only ${stockLevel.quantity} left`}
                              />
                              <ListItemSecondaryAction>
                                <IconButton
                                  edge="end"
                                  onClick={() => handleAdjustStock(product.id)}
                                >
                                  <EditIcon />
                                </IconButton>
                              </ListItemSecondaryAction>
                            </ListItem>
                          );
                        })}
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
                onClick={handleAddProduct}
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

            <TableContainer
              component={Paper}
              elevation={3}
              sx={{ maxHeight: "380px" }}
            >
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Product</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Sub Category</TableCell>
                    <TableCell align="right">Stock</TableCell>
                    <TableCell align="right">Price</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredProducts?.map((product) => {
                    const stockLevel = stockLevels?.find(
                      (sl) => sl.productId === product.id
                    );
                    const currentPrice =
                      product?.prices && product?.prices.length > 0
                        ? product?.prices[0].amount
                        : 0;

                    return (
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
                              <Typography
                                variant="caption"
                                color="textSecondary"
                              >
                                {product.sku}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          {product.category?.name || "Uncategorized"}
                        </TableCell>
                        <TableCell>
                          {product.subCategory?.name || "Uncategorized"}
                        </TableCell>
                        <TableCell align="right">
                          {/* {stockLevel?.quantity || 0} */}
                          {product.stock || 0}
                        </TableCell>
                        <TableCell align="right">
                          {/* ${currentPrice.toFixed(2)}$ */}₵
                          {product?.price.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={product.active ? "Active" : "Inactive"}
                            color={product.active ? "success" : "default"}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <IconButton
                            size="small"
                            onClick={() => handleEditProduct(product)}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => handleDeleteProduct(product.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}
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
                {products?.map((product) => {
                  const stockLevel = stockLevels?.find(
                    (sl) => sl.productId === product.id
                  );
                  // const quantity = stockLevel ? stockLevel.quantity : 0;
                  const quantity = product.stock || 0;
                  const reorderPoint = stockLevel ? stockLevel.reorderPoint : 0;
                  const maxStock = Math.max(quantity, reorderPoint * 2, 100);
                  const stockPercent = (quantity / maxStock) * 100;

                  return (
                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
                      <Paper variant="outlined" elevation={6}>
                        <CardContent>
                          <Typography variant="h6">{product.name}</Typography>
                          <Typography color="textSecondary" gutterBottom>
                            {product.sku}
                          </Typography>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              mb: 1,
                            }}
                          >
                            <Typography variant="body2" sx={{ mr: 1 }}>
                              Stock:
                            </Typography>
                            <Typography fontWeight="bold">
                              {quantity} {product.unit}
                            </Typography>
                          </Box>
                          {reorderPoint > 0 && (
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                mb: 1,
                              }}
                            >
                              <Typography variant="body2" sx={{ mr: 1 }}>
                                Reorder at:
                              </Typography>
                              <Typography fontWeight="bold">
                                {reorderPoint} {product.unit}
                              </Typography>
                            </Box>
                          )}
                          <LinearProgress
                            variant="determinate"
                            value={stockPercent}
                            color={
                              quantity === 0
                                ? "error"
                                : quantity <= reorderPoint
                                ? "warning"
                                : "success"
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
                              onClick={() => handleAdjustStock(product.id)}
                            >
                              Adjust Stock
                            </Button>
                            <Chip
                              label={
                                quantity === 0
                                  ? "Out of Stock"
                                  : quantity <= 10
                                  ? "Low Stock"
                                  : "In Stock"
                              }
                              color={
                                quantity === 0
                                  ? "error"
                                  : quantity <= 10
                                  ? "warning"
                                  : "success"
                              }
                              size="small"
                            />
                          </Box>
                        </CardContent>
                      </Paper>
                    </Grid>
                  );
                })}
              </Grid>
            </Paper>
          </TabPanel>

          <TabPanel value={activeTab} index={3}>
            {/* Sales Content */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Typography variant="h4">Sales Records</Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddSale}
              >
                New Sale
              </Button>
            </Box>

            {/* <Card elevation={3}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Sales History
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Date</TableCell>
                        <TableCell>Code</TableCell>
                        <TableCell align="right">Amount</TableCell>
                        <TableCell>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {sales.map((sale) => (
                        <TableRow key={sale.id}>
                          <TableCell>
                            {new Date(sale.date).toLocaleDateString()}
                          </TableCell>
                          <TableCell>{sale.code}</TableCell>
                          <TableCell align="right">${sale?.total}</TableCell>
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
            </Card> */}

            <Card elevation={3}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Sales History
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Date</TableCell>
                        <TableCell>Code</TableCell>
                        <TableCell align="right">Amount</TableCell>
                        <TableCell>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {sales?.map((sale) => (
                        <Fragment key={sale.id}>
                          <TableRow>
                            <TableCell>
                              {new Date(sale.date).toLocaleDateString()}
                            </TableCell>
                            <TableCell>{sale.code}</TableCell>
                            <TableCell align="right">${sale?.total}</TableCell>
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

                          {/* Accordion for Sale Items */}
                          <TableRow>
                            <TableCell colSpan={4} sx={{ p: 0 }}>
                              <Accordion>
                                <AccordionSummary
                                  expandIcon={<ExpandMoreIcon />}
                                >
                                  <Typography variant="subtitle2">
                                    Products ({sale?.items.length || 0})
                                  </Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                  {sale?.items && sale?.items.length > 0 ? (
                                    <Table size="small">
                                      <TableHead>
                                        <TableRow>
                                          <TableCell>Product</TableCell>
                                          <TableCell>SKU</TableCell>
                                          <TableCell align="right">
                                            Quantity
                                          </TableCell>
                                          <TableCell>Unit</TableCell>
                                          <TableCell align="right">
                                            Unit Price
                                          </TableCell>
                                          <TableCell align="right">
                                            Line Total
                                          </TableCell>
                                        </TableRow>
                                      </TableHead>
                                      <TableBody>
                                        {sale?.items.map((item) => {
                                          const unitPrice = Number(
                                            item.product?.price || 0
                                          );
                                          const qty = Number(item.qty || 0);
                                          const lineTotal = unitPrice * qty;
                                          return (
                                            <TableRow key={item.id}>
                                              <TableCell>
                                                {item.product?.name ||
                                                  "Unknown"}
                                              </TableCell>
                                              <TableCell>
                                                {item.product?.sku}
                                              </TableCell>
                                              <TableCell align="right">
                                                {qty}
                                              </TableCell>
                                              <TableCell>{item.unit}</TableCell>
                                              <TableCell align="right">
                                                ${unitPrice.toFixed(2)}
                                              </TableCell>
                                              <TableCell align="right">
                                                ${lineTotal.toFixed(2)}
                                              </TableCell>
                                            </TableRow>
                                          );
                                        })}
                                      </TableBody>
                                    </Table>
                                  ) : (
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                    >
                                      No products recorded for this sale.
                                    </Typography>
                                  )}
                                </AccordionDetails>
                              </Accordion>
                            </TableCell>
                          </TableRow>
                        </Fragment>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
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
                            <TableCell align="right">Current Stock</TableCell>
                            <TableCell align="right">Reorder Point</TableCell>
                            <TableCell align="right">Status</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {products?.map((product) => {
                            const stockLevel = stockLevels?.find(
                              (sl) => sl.productId === product.id
                            );
                            const quantity = stockLevel
                              ? stockLevel.quantity
                              : 0;
                            const reorderPoint = stockLevel
                              ? stockLevel.reorderPoint
                              : 0;

                            return (
                              <TableRow key={product.id}>
                                <TableCell>{product.name}</TableCell>
                                <TableCell>
                                  {product.category?.name || "Uncategorized"}
                                </TableCell>
                                <TableCell align="right">{quantity}</TableCell>
                                <TableCell align="right">
                                  {reorderPoint}
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={
                                      quantity === 0
                                        ? "Out of Stock"
                                        : quantity <= reorderPoint
                                        ? "Low Stock"
                                        : "In Stock"
                                    }
                                    color={
                                      quantity === 0
                                        ? "error"
                                        : quantity <= reorderPoint
                                        ? "warning"
                                        : "success"
                                    }
                                    size="small"
                                  />
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          <TabPanel value={activeTab} index={5}>
            {/* Utilities Content */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Typography variant="h4">Category Management</Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddCategory}
              >
                Add Category
              </Button>
            </Box>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Categories
                    </Typography>
                    <TableContainer sx={{ maxHeight: "400px" }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Subcategories</TableCell>
                            <TableCell>Products</TableCell>
                            <TableCell>Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {categories?.map((category) => (
                            <TableRow key={category.id}>
                              <TableCell>
                                <Box
                                  sx={{ display: "flex", alignItems: "center" }}
                                >
                                  <Avatar
                                    sx={{
                                      bgcolor: "primary.main",
                                      mr: 2,
                                      width: 32,
                                      height: 32,
                                    }}
                                  >
                                    <CategoryIcon fontSize="small" />
                                  </Avatar>
                                  <Typography fontWeight="bold">
                                    {category.name}
                                  </Typography>
                                </Box>
                              </TableCell>
                              <TableCell>
                                {
                                  subCategories?.filter(
                                    (sub) => sub.categoryId === category.id
                                  )?.length
                                }
                              </TableCell>
                              <TableCell>
                                {
                                  products?.filter(
                                    (p) => p.categoryId === category.id
                                  )?.length
                                }
                              </TableCell>
                              <TableCell>
                                <IconButton
                                  size="small"
                                  onClick={() => handleEditCategory(category)}
                                >
                                  <EditIcon />
                                </IconButton>
                                <IconButton
                                  size="small"
                                  onClick={() =>
                                    handleDeleteCategory(category.id)
                                  }
                                  disabled={
                                    subCategories?.filter(
                                      (sub) => sub.categoryId === category.id
                                    )?.length > 0 ||
                                    products?.filter(
                                      (p) => p.categoryId === category.id
                                    )?.length > 0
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

              <Grid size={{ xs: 12, md: 6 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 2,
                      }}
                    >
                      <Typography variant="h6">Subcategories</Typography>
                      <Button
                        size="small"
                        startIcon={<AddIcon />}
                        onClick={handleAddSubcategory}
                        disabled={categories?.length === 0}
                      >
                        Add Subcategory
                      </Button>
                    </Box>
                    <TableContainer sx={{ maxHeight: "400px" }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Parent Category</TableCell>
                            <TableCell>Products</TableCell>
                            <TableCell>Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {subCategories?.map((subcategory) => {
                            const parentCategory = categories?.find(
                              (cat) => cat.id === subcategory.categoryId
                            );
                            return (
                              <TableRow key={subcategory.id}>
                                <TableCell>
                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <Avatar
                                      sx={{
                                        bgcolor: "secondary.main",
                                        mr: 2,
                                        width: 32,
                                        height: 32,
                                      }}
                                    >
                                      <CategoryIcon fontSize="small" />
                                    </Avatar>
                                    <Typography>{subcategory.name}</Typography>
                                  </Box>
                                </TableCell>
                                <TableCell>
                                  {parentCategory
                                    ? parentCategory.name
                                    : "Unknown"}
                                </TableCell>
                                <TableCell>
                                  {
                                    products?.filter(
                                      (p) => p.subCategoryId === subcategory.id
                                    )?.length
                                  }
                                </TableCell>
                                <TableCell>
                                  <IconButton
                                    size="small"
                                    onClick={() =>
                                      handleEditSubcategory(subcategory)
                                    }
                                  >
                                    <EditIcon />
                                  </IconButton>
                                  <IconButton
                                    size="small"
                                    onClick={() =>
                                      handleDeleteSubcategory(subcategory.id)
                                    }
                                    disabled={
                                      products?.filter(
                                        (p) =>
                                          p.subCategoryId === subcategory.id
                                      )?.length > 0
                                    }
                                  >
                                    <DeleteIcon />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </TableContainer>
                    {subCategories?.length === 0 && (
                      <Box sx={{ textAlign: "center", py: 4 }}>
                        <Typography color="textSecondary">
                          {categories?.length === 0
                            ? "No categories yet. Create a category first, then add subcategories."
                            : "No subcategories yet. Add subcategories to your categories."}
                        </Typography>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>
        </Box>
      </Box>

      {/* Add/Edit Product Dialog */}
      <Dialog
        open={openProductDialog}
        onClose={() => setOpenProductDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {currentProduct?.id ? "Edit Product" : "Add New Product"}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            {/* Product Name field */}
            <TextField
              autoFocus
              label="Product Name"
              fullWidth
              variant="outlined"
              value={currentProduct?.name || ""}
              onChange={(e) =>
                setCurrentProduct({ ...currentProduct, name: e.target.value })
              }
            />

            {/* SKU field */}
            <TextField
              label="SKU"
              fullWidth
              variant="outlined"
              value={currentProduct?.sku || ""}
              onChange={(e) =>
                setCurrentProduct({ ...currentProduct, sku: e.target.value })
              }
            />

            {/* <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={currentProduct?.categoryId || ""}
                label="Category"
                onChange={(e) => {
                  const selectedCategoryId = e.target.value;

                  setCurrentProduct({
                    ...currentProduct,
                    categoryId: selectedCategoryId,
                    subCategoryId: "", // reset subCategory when category changes
                  });

                  // Filter fresh from all subCategories
                  setTempSubCategories(
                    subCategories.filter(
                      (t) => t.categoryId === selectedCategoryId
                    )
                  );
                }}
              >
                {categories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl> */}

            {/* category field */}

            <FormControl fullWidth>
              <Autocomplete
                options={categories}
                getOptionLabel={(option) => option.name} // display category name
                value={
                  categories?.find(
                    (cat) => cat.id === currentProduct?.categoryId
                  ) || null
                }
                onChange={(event, newValue) => {
                  const selectedCategoryId = newValue ? newValue.id : "";

                  setCurrentProduct({
                    ...currentProduct,
                    categoryId: selectedCategoryId,
                    subCategoryId: "", // reset subCategory when category changes
                  });

                  setTempSubCategories(
                    subCategories?.filter(
                      (t) => t.categoryId === selectedCategoryId
                    )
                  );
                }}
                renderInput={(params) => (
                  <TextField {...params} label="Category" variant="outlined" />
                )}
              />
            </FormControl>

            {/* {currentProduct?.categoryId && (
              <FormControl fullWidth>
                <InputLabel>Sub Category</InputLabel>
                <Select
                  value={currentProduct?.subCategoryId || ""}
                  label="Sub Category"
                  onChange={(e) =>
                    setCurrentProduct({
                      ...currentProduct,
                      subCategoryId: e.target.value,
                    })
                  }
                >
                  {tempSubCategories.map((subCategory) => (
                    <MenuItem key={subCategory.id} value={subCategory.id}>
                      {subCategory.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )} */}

            {/* sub-category field */}
            <FormControl fullWidth sx={{ mt: 2 }}>
              <Autocomplete
                options={tempSubCategories?.filter(
                  (t) => t.categoryId === currentProduct?.categoryId
                )}
                getOptionLabel={(option) => option.name}
                disabled={!currentProduct?.categoryId}
                value={
                  tempSubCategories?.find(
                    (sub) => sub.id === currentProduct?.subCategoryId
                  ) || null
                }
                onChange={(event, newValue) => {
                  setCurrentProduct({
                    ...currentProduct,
                    subCategoryId: newValue ? newValue.id : "",
                  });
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Sub Category"
                    variant="outlined"
                  />
                )}
              />
            </FormControl>

            {/* description field */}
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={3}
              variant="outlined"
              value={currentProduct?.description || ""}
              onChange={(e) =>
                setCurrentProduct({
                  ...currentProduct,
                  description: e.target.value,
                })
              }
            />

            {/* stock field */}
            <TextField
              label="Stock"
              fullWidth
              type="number"
              value={currentProduct?.stock ?? 1}
              inputProps={{
                step: 0.5,
                min: 0.5,
              }}
              onChange={(e) =>
                setCurrentProduct({
                  ...currentProduct,
                  stock: parseFloat(e.target.value),
                })
              }
            />

            {/* price field */}
            <TextField
              label="Price"
              fullWidth
              type="number"
              value={currentProduct?.price ?? 1}
              // inputProps={{
              //   min: 0.2,
              // }}
              onChange={(e) =>
                setCurrentProduct({
                  ...currentProduct,
                  price: parseFloat(e.target.value),
                })
              }
            />

            {/* unit field */}
            <FormControl fullWidth>
              <InputLabel>Unit</InputLabel>
              <Select
                value={currentProduct?.unit || "Pieces"}
                label="Unit"
                onChange={(e) =>
                  setCurrentProduct({ ...currentProduct, unit: e.target.value })
                }
              >
                {UnitOptions?.map((unit) => (
                  <MenuItem key={unit} value={unit}>
                    {unit}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControlLabel
              control={
                <Checkbox
                  checked={currentProduct?.active || false}
                  onChange={(e) =>
                    setCurrentProduct({
                      ...currentProduct,
                      active: e.target.checked,
                    })
                  }
                />
              }
              label="Active Product"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenProductDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveProduct} variant="contained">
            {currentProduct?.id ? "Update" : "Add"} Product
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Sale Dialog */}
      <Dialog
        open={openSaleDialog}
        onClose={() => setOpenSaleDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Record New Sale</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            {currentSale?.items.map((item, index) => (
              <Box
                key={index}
                sx={{ display: "flex", gap: 1, alignItems: "center" }}
              >
                <Autocomplete
                  options={products?.filter(
                    (product) => !item.sku || product.sku === item.sku
                  )}
                  getOptionLabel={(option) => option.name}
                  value={products?.find((p) => p.id === item.productId) || null}
                  onChange={(event, newValue) => {
                    handleSaleItemChange(
                      index,
                      "productId",
                      newValue ? newValue.id : ""
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      focused
                      {...params}
                      label="Product"
                      variant="outlined"
                      required
                    />
                  )}
                  sx={{ minWidth: 200 }}
                />

                {/* SKU selector */}
                <Autocomplete
                  options={products?.filter(
                    (product) =>
                      !item.productId || product.id === item.productId
                  )}
                  getOptionLabel={(option) => option.sku}
                  value={products?.find((p) => p.sku === item.sku) || null}
                  onChange={(event, newValue) => {
                    handleSaleItemChange(
                      index,
                      "sku",
                      newValue ? newValue.sku : ""
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="SKU"
                      variant="outlined"
                      required
                    />
                  )}
                  sx={{ minWidth: 200 }}
                />
                <TextField
                  label="Quantity"
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    handleSaleItemChange(
                      index,
                      "quantity",
                      parseInt(e.target.value) || 0
                    )
                  }
                  inputProps={{ min: 1 }}
                  sx={{ width: 100 }}
                />

                {/* Unit Selector */}
                <Autocomplete
                  options={UnitOptions}
                  value={item.unit || "Yards"}
                  onChange={(event, newValue) =>
                    handleSaleItemChange(index, "unit", newValue)
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Unit"
                      variant="outlined"
                      required
                    />
                  )}
                  sx={{ minWidth: 120 }}
                />

                <TextField
                  label="Price"
                  type="number"
                  value={products?.find((p) => p.sku === item.sku)?.price || 0}
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position="start">$</InputAdornment>
                    ),
                  }}
                  sx={{ width: 120 }}
                />
                <IconButton
                  onClick={() => handleRemoveSaleItem(index)}
                  disabled={currentSale?.items.length <= 1}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            ))}
            <Button onClick={handleAddSaleItem} startIcon={<AddIcon />}>
              Add Another Item
            </Button>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSaleDialog(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={() => {
              const isValid = currentSale.items.every(
                (item) =>
                  item.productId &&
                  item.sku &&
                  item.quantity > 0 &&
                  (products?.find((p) => p.sku === item.sku)?.price ?? 0) > 0
              );

              if (!isValid) {
                showSnackbar(
                  "Please fill in all fields before recording the sale.",
                  "error"
                );
                return;
              }

              handleSaveSale();
            }}
          >
            Record Sale
          </Button>
        </DialogActions>
      </Dialog>

      {/* Stock Adjustment Dialog */}
      <Dialog
        open={openAdjustmentDialog}
        onClose={() => setOpenAdjustmentDialog(false)}
      >
        <DialogTitle>Adjust Stock for {currentProduct?.name}</DialogTitle>
        <DialogContent>
          <Box
            sx={{
              pt: 1,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              minWidth: 300,
            }}
          >
            <TextField
              label="New Quantity"
              type="number"
              fullWidth
              value={currentProduct?.stockAdjustment || ""}
              onChange={(e) =>
                setCurrentProduct({
                  ...currentProduct,
                  stockAdjustment: parseInt(e.target.value),
                })
              }
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdjustmentDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveAdjustment} variant="contained">
            Adjust Stock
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

      {/* Category Dialog */}
      <Dialog
        open={openCategoryDialog}
        onClose={() => setOpenCategoryDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {currentCategory?.id ? "Edit Category" : "Add New Category"}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <TextField
              focused
              autoFocus
              margin="dense"
              label="Category Name"
              fullWidth
              variant="outlined"
              value={currentCategory?.name || ""}
              onChange={(e) =>
                setCurrentCategory({ ...currentCategory, name: e.target.value })
              }
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCategoryDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveCategory} variant="contained">
            {currentCategory?.id ? "Update" : "Add"} Category
          </Button>
        </DialogActions>
      </Dialog>

      {/* Subcategory Dialog */}
      <Dialog
        open={openSubcategoryDialog}
        onClose={() => setOpenSubcategoryDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {currentCategory?.id ? "Edit Subcategory" : "Add New Subcategory"}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            <FormControl fullWidth>
              <InputLabel>Parent Category</InputLabel>
              <Select
                value={currentCategory?.categoryId || ""}
                label="Parent Category"
                onChange={(e) =>
                  setCurrentCategory({
                    ...currentCategory,
                    categoryId: parseInt(e.target.value),
                  })
                }
                // disabled={!!currentCategory?.id} // Don't allow changing parent for existing subcategories
              >
                {categories?.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              margin="dense"
              label="Subcategory Name"
              fullWidth
              variant="outlined"
              value={currentCategory?.name || ""}
              onChange={(e) =>
                setCurrentCategory({ ...currentCategory, name: e.target.value })
              }
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSubcategoryDialog(false)}>
            Cancel
          </Button>
          <Button onClick={handleSaveSubcategory} variant="contained">
            {currentCategory?.id ? "Update" : "Add"} Subcategory
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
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
