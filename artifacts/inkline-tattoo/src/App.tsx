import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Artists from "@/pages/Artists";
import Piercers from "@/pages/Piercers";
import Services from "@/pages/Services";
import Specials from "@/pages/Specials";
import BookSession from "@/pages/BookSession";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <>
      <Banner />
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/artists" component={Artists} />
        <Route path="/piercers" component={Piercers} />
        <Route path="/services" component={Services} />
        <Route path="/specials" component={Specials} />
        <Route path="/book" component={BookSession} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
      <Footer />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}

export default App;
