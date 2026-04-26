import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTranslation } from "react-i18next";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  firstName: z.string().min(2, { message: "First name is required" }),
  lastName: z.string().min(2, { message: "Last name is required" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(10, { message: "Please enter a valid phone number" }),
  address: z.string().min(5, { message: "Address is required" }),
  city: z.string().min(2, { message: "City is required" }),
  state: z.string().min(2, { message: "State/Province is required" }),
  zip: z.string().min(5, { message: "Zip/Postal code is required" }),
  country: z.string().min(2, { message: "Country is required" }),
  paymentMethod: z.enum(["creditCard", "paypal", "bankTransfer"]),
  cardName: z.string().optional(),
  cardNumber: z.string().optional(),
  expiration: z.string().optional(),
  cvv: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof formSchema>;

const Checkout: React.FC = () => {
  const { t } = useTranslation();
  const { language, isRTL } = useLanguage();
  const { cartItems, cartTotal, isLoading, clearCart } = useCart();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  
  // Tax and shipping costs
  const shippingCost = 5.99;
  const taxRate = 0.08; // 8%
  const taxAmount = cartTotal * taxRate;
  const orderTotal = cartTotal + shippingCost + taxAmount;
  
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      country: "",
      paymentMethod: "creditCard",
      cardName: "",
      cardNumber: "",
      expiration: "",
      cvv: "",
    },
  });
  
  const watchPaymentMethod = form.watch("paymentMethod");
  
  const onSubmit = async (data: CheckoutFormValues) => {
    if (cartItems.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Your cart is empty. Add some books before checkout.",
        variant: "destructive",
      });
      return;
    }
    
    try {
      // Prepare shipping address object
      const shippingAddress = {
        firstName: data.firstName,
        lastName: data.lastName,
        address: data.address,
        city: data.city,
        state: data.state,
        zip: data.zip,
        country: data.country,
        phone: data.phone,
      };
      
      // Prepare order data
      const orderData = {
        order: {
          userId: "guest-user", // For this demo we use a fixed user ID
          totalAmount: orderTotal.toString(),
          status: "pending",
          shippingAddress,
        },
        items: cartItems.map(item => ({
          bookId: item.bookId,
          quantity: item.quantity,
          price: item.book.price,
        })),
      };
      
      // Create order via API
      const response = await apiRequest("POST", "/api/orders", orderData);
      const order = await response.json();
      
      // Show success message
      setOrderId(order.id.toString());
      setOrderComplete(true);
      
      // Clear cart
      await clearCart();
      
      toast({
        title: "Order Placed Successfully",
        description: `Your order #${order.id} has been placed.`,
      });
    } catch (error) {
      console.error("Error creating order:", error);
      toast({
        title: "Error",
        description: "There was a problem processing your order. Please try again.",
        variant: "destructive",
      });
    }
  };
  
  if (orderComplete && orderId) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-check text-green-500 text-2xl"></i>
            </div>
            <h1 className="text-3xl font-serif font-bold text-green-600 mb-2">
              {t("checkout.orderComplete")}
            </h1>
            <p className="text-gray-700 mb-4">
              {t("checkout.thankYou")}
            </p>
            <div className="bg-gray-50 p-4 rounded mb-6">
              <p className="text-gray-500">{t("checkout.orderNumber")}: <span className="font-semibold">{orderId}</span></p>
              <p className="text-sm text-gray-500 mt-1">
                {t("checkout.confirmation")} {form.getValues("email")}
              </p>
            </div>
            <Button 
              className="bg-accent hover:bg-yellow-700 text-white"
              onClick={() => navigate("/")}
            >
              {t("checkout.continue")}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif font-bold mb-8">{t("checkout.title")}</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Checkout Form */}
        <div className="w-full lg:w-2/3">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <Accordion type="single" collapsible defaultValue="contact">
                {/* Contact Information */}
                <AccordionItem value="contact" className="border p-4 rounded-lg">
                  <AccordionTrigger className="px-2">
                    <div className="flex items-center">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center mr-2">
                        1
                      </span>
                      <h2 className="text-xl font-medium">{t("checkout.contact")}</h2>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-2 pt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("checkout.firstName")}</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("checkout.lastName")}</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("checkout.email")}</FormLabel>
                            <FormControl>
                              <Input {...field} type="email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("checkout.phone")}</FormLabel>
                            <FormControl>
                              <Input {...field} type="tel" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </AccordionContent>
                </AccordionItem>
                
                {/* Shipping Address */}
                <AccordionItem value="shipping" className="border p-4 rounded-lg">
                  <AccordionTrigger className="px-2">
                    <div className="flex items-center">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center mr-2">
                        2
                      </span>
                      <h2 className="text-xl font-medium">{t("checkout.shipping")}</h2>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-2 pt-4">
                    <div className="grid grid-cols-1 gap-4">
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("checkout.address")}</FormLabel>
                            <FormControl>
                              <Textarea {...field} rows={3} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="city"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("checkout.city")}</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="state"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("checkout.state")}</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="zip"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("checkout.zip")}</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="country"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("checkout.country")}</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select country" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="US">United States</SelectItem>
                                  <SelectItem value="SA">Saudi Arabia</SelectItem>
                                  <SelectItem value="UAE">United Arab Emirates</SelectItem>
                                  <SelectItem value="EG">Egypt</SelectItem>
                                  <SelectItem value="QA">Qatar</SelectItem>
                                  <SelectItem value="KW">Kuwait</SelectItem>
                                  <SelectItem value="JO">Jordan</SelectItem>
                                  <SelectItem value="LB">Lebanon</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                
                {/* Payment Method */}
                <AccordionItem value="payment" className="border p-4 rounded-lg">
                  <AccordionTrigger className="px-2">
                    <div className="flex items-center">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center mr-2">
                        3
                      </span>
                      <h2 className="text-xl font-medium">{t("checkout.payment")}</h2>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-2 pt-4">
                    <FormField
                      control={form.control}
                      name="paymentMethod"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="space-y-4"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="creditCard" id="creditCard" />
                                <Label htmlFor="creditCard" className="flex items-center">
                                  <i className="far fa-credit-card mr-2"></i> Credit Card
                                </Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="paypal" id="paypal" />
                                <Label htmlFor="paypal" className="flex items-center">
                                  <i className="fab fa-paypal mr-2"></i> PayPal
                                </Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="bankTransfer" id="bankTransfer" />
                                <Label htmlFor="bankTransfer" className="flex items-center">
                                  <i className="fas fa-university mr-2"></i> Bank Transfer
                                </Label>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    {watchPaymentMethod === "creditCard" && (
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="cardName"
                          render={({ field }) => (
                            <FormItem className="col-span-2">
                              <FormLabel>{t("checkout.cardName")}</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="cardNumber"
                          render={({ field }) => (
                            <FormItem className="col-span-2">
                              <FormLabel>{t("checkout.cardNumber")}</FormLabel>
                              <FormControl>
                                <Input {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="expiration"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("checkout.expiration")}</FormLabel>
                              <FormControl>
                                <Input {...field} placeholder="MM/YY" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="cvv"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("checkout.cvv")}</FormLabel>
                              <FormControl>
                                <Input {...field} maxLength={4} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
                
                {/* Order Review */}
                <AccordionItem value="review" className="border p-4 rounded-lg">
                  <AccordionTrigger className="px-2">
                    <div className="flex items-center">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center mr-2">
                        4
                      </span>
                      <h2 className="text-xl font-medium">{t("checkout.review")}</h2>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-2 pt-4">
                    <div className="space-y-4">
                      <div className="border-b pb-4">
                        <h3 className="font-medium mb-2">{t("checkout.items")}</h3>
                        {cartItems.length === 0 ? (
                          <p className="text-gray-500">{t("cart.empty")}</p>
                        ) : (
                          <ul className="space-y-3">
                            {cartItems.map(item => (
                              <li key={item.id} className="flex justify-between">
                                <div className="flex items-center">
                                  <div className="w-8 h-12 bg-cover bg-center mr-2" style={{ backgroundImage: `url(${item.book.coverImage})` }}></div>
                                  <div>
                                    <p className="font-medium">
                                      {language === "en" ? item.book.titleEn : item.book.titleAr}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                      Qty: {item.quantity}
                                    </p>
                                  </div>
                                </div>
                                <span>${(parseFloat(item.book.price) * item.quantity).toFixed(2)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full bg-accent hover:bg-yellow-700 text-white py-3"
                        disabled={isLoading || cartItems.length === 0}
                      >
                        {t("checkout.placeOrder")}
                      </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </form>
          </Form>
        </div>
        
        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-medium mb-4">{t("checkout.orderSummary")}</h2>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span>{t("checkout.items")} ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t("checkout.shipping")}</span>
                  <span>${shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t("checkout.tax")}</span>
                  <span>${taxAmount.toFixed(2)}</span>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div className="flex justify-between font-bold text-lg">
                <span>{t("checkout.total")}</span>
                <span>${orderTotal.toFixed(2)}</span>
              </div>
              
              <div className="mt-6 bg-gray-50 p-4 rounded-lg text-sm text-gray-600">
                <p className="flex items-center">
                  <i className="fas fa-shield-alt mr-2 text-green-600"></i>
                  Secure checkout - your payment information is encrypted
                </p>
              </div>
              
              <div className="mt-4 text-center">
                <Button 
                  variant="outline" 
                  className="text-primary"
                  onClick={() => navigate("/")}
                >
                  <i className="fas fa-arrow-left mr-2"></i>
                  {t("checkout.continueShopping")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
