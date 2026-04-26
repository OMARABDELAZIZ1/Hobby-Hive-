import { Switch, Route } from "wouter";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import BookDetail from "./pages/BookDetail";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import NewReleases from "./pages/NewReleases";
import Bestsellers from "./pages/Bestsellers";
import SpecialOffers from "./pages/SpecialOffers";
import AuthPage from "./pages/auth-page";
import NotFound from "./pages/not-found";
import { Toaster } from "@/components/ui/toaster";
import { ProtectedRoute } from "./lib/protected-route";
import { AuthProvider } from "./hooks/use-auth";

function App() {
  return (
    <AuthProvider>
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/catalog" component={Catalog} />
          <Route path="/catalog/:categoryId" component={Catalog} />
          <Route path="/book/:id" component={BookDetail} />
          <ProtectedRoute path="/checkout" component={Checkout} />
          <Route path="/contact" component={Contact} />
          <Route path="/new-releases" component={NewReleases} />
          <Route path="/bestsellers" component={Bestsellers} />
          <Route path="/special-offers" component={SpecialOffers} />
          <Route path="/auth" component={AuthPage} />
          <Route component={NotFound} />
        </Switch>
      </Layout>
      <Toaster />
    </AuthProvider>
  );
}

export default App;
