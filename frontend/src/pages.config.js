import Layout from "@/Layout";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import Shop from "@/pages/Shop";
import ProductDetail from "@/pages/ProductDetail";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import Appointment from "@/pages/Appointment";
import TrackOrder from "@/pages/TrackOrder";
import AdminPanel from "@/pages/AdminPanel";

// Route name -> page component. Keys are used both for the URL path
// (`/<key>`) and by createPageUrl(<key>).
export const pagesConfig = {
  Layout,
  mainPage: "Home",
  Pages: {
    Home,
    Services,
    Shop,
    ProductDetail,
    Cart,
    Checkout,
    Appointment,
    TrackOrder,
    AdminPanel,
  },
};
