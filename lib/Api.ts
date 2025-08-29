import axios from "axios";
import https from "https";

const Api = "https://re-cyclonic.runasp.net/api";

// Development HTTPS agent for self-signed certs
const httpsAgent = new https.Agent({
  rejectUnauthorized: false, // allow self-signed certificates (DEV ONLY)
});

const api = axios.create({
  baseURL: Api,
  headers: {
    "Content-Type": "application/json",
  },
  httpsAgent, // apply to all requests
});

// ---------------------- USER ---------------------- //
export async function CreateUser(
  firstName: string,
  lastName: string,
  phoneNumber: string,
  email: string,
  password: string,
  profilePicture?: File
) {
  const formData = new FormData();
  formData.append("FirstName", firstName);
  formData.append("LastName", lastName);
  formData.append("PhoneNumber", phoneNumber);
  formData.append("Email", email);
  formData.append("Password", password);
  if (profilePicture) formData.append("ProfilePicture", profilePicture);

  const res = await api.post("/user/createuser", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function Signup(user: {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  password: string;
}) {
  const res = await api.post("/user/signup", user);
  return res.data;
}

export async function Login(credentials: { Identifier: string; Password: string }) {
  const res = await api.post("/user/login", credentials);
  return res.data;
}

export async function DeleteUser(id: number) {
  return api.delete(`/user/deleteuser/${id}`);
}

export async function GetAllUsers() {
  const res = await api.get("/user/getallusers");
  return res.data;
}

export async function GetUserByPhoneNumber(phone: string) {
  const res = await api.get(`/user/getuserbyphonenumber/${phone}`);
  return res.data;
}

export async function GetUserByName(name: string) {
  const res = await api.get(`/user/getuserbyname/${name}`);
  return res.data;
}

// ---------------------- ADMIN ----------------------
export async function GetAdminByEmail(email: string) {
  const res = await api.get(`/admin/getadminbyemail/${email}`);
  return res.data;
}

// ---------------------- PRODUCT ----------------------
export async function CreateProduct(
  name: string,
  description: string,
  price: number,
  image: string
) {
  const formData = new FormData();
  formData.append("Name", name);
  formData.append("Description", description);
  formData.append("Price", price.toString());
  formData.append("Image", image);

  const res = await api.post("/product/create", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function EditProduct(
  id: number,
  name: string,
  description: string,
  price: number,
  image?: string
) {
  const formData = new FormData();
  formData.append("Name", name);
  formData.append("Description", description);
  formData.append("Price", price.toString());
  if (image) formData.append("Image", image);

  const res = await api.put(`/product/edit/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function DeleteProduct(id: number) {
  return api.delete(`/product/delete/${id}`);
}

export async function GetAllProducts() {
  const res = await api.get("/product/getallproducts");
  return res.data;
}

export async function GetProductById(id: number) {
  const res = await api.get(`/product/getproductbyid/${id}`);
  return res.data;
}

export async function GetProductByName(name: string) {
  const res = await api.get(`/product/getproductbyname/${name}`);
  return res.data;
}

// ---------------------- ORDER ----------------------
export async function CreateOrder(payload: {
  userId: number
  totalPrice: number
  status: string
  createdAt: string
  items: { productId: number; quantity: number; price: number }[]
}) {
  const requestPayload = {
    userId: payload.userId,
    totalPrice: payload.totalPrice,
    status: payload.status,
    createdAt: payload.createdAt,
    orderItems: payload.items.map((i) => ({
      productId: i.productId,
      quantity: i.quantity,
      price: i.price,
    })),
  }

  console.log("Sending order:", requestPayload)

  const res = await api.post("/order/create", requestPayload)
  return res.data
}







export async function DeleteOrder(id: number) {
  return api.delete(`/order/delete/${id}`);
}

export async function GetAllOrders() {
  const res = await api.get("/order/getallorders");
  return res.data;
}

export async function GetOrderById(id: number) {
  const res = await api.get(`/order/getorderbyid/${id}`);
  return res.data;
}

export async function GetOrdersByUserPhoneNumber(phone: string) {
  const res = await api.get(`/order/getorderbyuserphonenumber/${phone}`);
  return res.data;
}

// ---------------------- RECYCLE REQUEST ----------------------
export async function CreateRecycleRequest(
  category: string,
  deviceModel: string,
  condition: string,
  userId: number,
  images?: File[]
) {
  const formData = new FormData();
  formData.append("Category", category);
  formData.append("DeviceModel", deviceModel);
  formData.append("Condition", condition);
  formData.append("UserId", userId.toString());
  if (images) {
    images.forEach((file) => formData.append("Images", file));
  }

  const res = await api.post("/recyclerequest/create", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function DeleteRecycleRequest(id: number) {
  return api.delete(`/recyclerequest/delete/${id}`);
}

export async function GetAllRecycleRequests() {
  const res = await api.get("/recyclerequest/getallrecyclerequest");
  return res.data;
}

export async function GetRecycleRequestById(id: number) {
  const res = await api.get(`/recyclerequest/getrecyclerequestbyid/${id}`);
  return res.data;
}

export async function GetRecycleRequestsByUserPhoneNumber(phone: string) {
  const res = await api.get(`/recyclerequest/getallrecyclerequestbyuserphonenumber/${phone}`);
  return res.data;
}
  