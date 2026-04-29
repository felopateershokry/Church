import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AdminDashboard from "./pages/AdminDashboard";
import AminBoys from "./pages/AminBoys";
import AminGirls from "./pages/AminGirls";
import FirstBoys from "./pages/FirstBoys/FirstBoys";
import SecondBoys from "./pages/SecondBoys/SecondBoys";
import ThirdBoys from "./pages/ThirdBoys/ThirdBoys";
import FirstGirls from "./pages/FirstGirls/FirstGirls";
import SecondGirls from "./pages/SecondGirls/SecondGirls";
import ThirdGirls from "./pages/ThirdGirls/ThirdGirls";

import List5odam from "./pages/List5odam";
import Single5odam from "./pages/Single5odam";
import AddPage from "./pages/AddPage";

import ListMakhdom from "./pages/ListMakhdom";
import SingleMakhdom from "./pages/SingelMakhdom";
import AddMakhdom from "./pages/AddMakhdom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import AddPageFB from "./pages/FirstBoys/AddPageFB";
import List5odamFB from "./pages/FirstBoys/List5odamFB";
import Single5odamFB from "./pages/FirstBoys/Single5odamFB";
import AddMakhdomFB from "./pages/FirstBoys/AddMakhdomFB";
import SingleMakhdomFB from "./pages/FirstBoys/SingelMakhdomFB";
import ListMakhdomFB from "./pages/FirstBoys/ListMakhdomFB";
import AddMakhdomTB from "./pages/ThirdBoys/AddMakhdomTB";
import SingleMakhdomTB from "./pages/ThirdBoys/SingelMakhdomTB";
import ListMakhdomTB from "./pages/ThirdBoys/ListMakhdomTB";
import AddPageTB from "./pages/ThirdBoys/AddPageTB";
import Single5odamTB from "./pages/ThirdBoys/Single5odamTB";
import List5odamTB from "./pages/ThirdBoys/List5odamTB";

import { AuthProvider } from "./context/AuthContext";
import AddMakhdomFG from "./pages/FirstGirls/AddMakhdomFG";
import SingleMakhdomFG from "./pages/FirstGirls/SingelMakhdomFG";
import ListMakhdomFG from "./pages/FirstGirls/ListMakhdomFG";
import AddPageFG from "./pages/FirstGirls/AddPageFG";
import Single5odamFG from "./pages/FirstGirls/Single5odamFG";
import List5odamFG from "./pages/FirstGirls/List5odamFG";

import AddMakhdomSG from "./pages/SecondGirls/AddMakhdomSG";
import SingleMakhdomSG from "./pages/SecondGirls/SingelMakhdomSG";
import ListMakhdomSG from "./pages/SecondGirls/ListMakhdomSG";
import AddPageSG from "./pages/SecondGirls/AddPageSG";
import Single5odamSG from "./pages/SecondGirls/Single5odamSG";
import List5odamSG from "./pages/SecondGirls/List5odamSG";

import AddMakhdomTG from "./pages/ThirdGirls/AddMakhdomTG";
import SingleMakhdomTG from "./pages/ThirdGirls/SingelMakhdomTG";
import ListMakhdomTG from "./pages/ThirdGirls/ListMakhdomTG";
import AddPageTG from "./pages/ThirdGirls/AddPageTG";
import Single5odamTG from "./pages/ThirdGirls/Single5odamTG";
import List5odamTG from "./pages/ThirdGirls/List5odamTG";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/AminBoys"
        element={
          <ProtectedRoute>
            <AminBoys />
          </ProtectedRoute>
        }
      />
      <Route
        path="/AminGirls"
        element={
          <ProtectedRoute>
            <AminGirls />
          </ProtectedRoute>
        }
      />
      <Route
        path="/secondBoys"
        element={
          <ProtectedRoute>
            <SecondBoys />
          </ProtectedRoute>
        }
      />

      <Route
        path="/FirstBoys"
        element={
          <ProtectedRoute>
            <FirstBoys />
          </ProtectedRoute>
        }
      />
      <Route
        path="/list-khodam-boys1"
        element={
          <ProtectedRoute>
            <List5odamFB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-khodam-boys1/:id"
        element={
          <ProtectedRoute>
            <Single5odamFB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-khodam-boys1"
        element={
          <ProtectedRoute>
            <AddPageFB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-khodam-boys1/:id"
        element={
          <ProtectedRoute>
            <AddPageFB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/list-makhdom-boys1"
        element={
          <ProtectedRoute>
            <ListMakhdomFB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-makhdom-boys1/:id"
        element={
          <ProtectedRoute>
            <SingleMakhdomFB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-makhdom-boys1"
        element={
          <ProtectedRoute>
            <AddMakhdomFB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-makhdom-boys1/:id"
        element={
          <ProtectedRoute>
            <AddMakhdomFB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ThirdBoys"
        element={
          <ProtectedRoute>
            <ThirdBoys />
          </ProtectedRoute>
        }
      />
      <Route
        path="/list-khodam-boys3"
        element={
          <ProtectedRoute>
            <List5odamTB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-khodam-boys3/:id"
        element={
          <ProtectedRoute>
            <Single5odamTB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-khodam-boys3"
        element={
          <ProtectedRoute>
            <AddPageTB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-khodam-boys3/:id"
        element={
          <ProtectedRoute>
            <AddPageTB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/list-makhdom-boys3"
        element={
          <ProtectedRoute>
            <ListMakhdomTB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-makhdom-boys3/:id"
        element={
          <ProtectedRoute>
            <SingleMakhdomTB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-makhdom-boys3"
        element={
          <ProtectedRoute>
            <AddMakhdomTB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-makhdom-boys3/:id"
        element={
          <ProtectedRoute>
            <AddMakhdomTB />
          </ProtectedRoute>
        }
      />
      <Route
        path="/FirstGirls"
        element={
          <ProtectedRoute>
            <FirstGirls />
          </ProtectedRoute>
        }
      />
      <Route
        path="/list-khodam-girls1"
        element={
          <ProtectedRoute>
            <List5odamFG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-khodam-girls1/:id"
        element={
          <ProtectedRoute>
            <Single5odamFG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-khodam-girls1"
        element={
          <ProtectedRoute>
            <AddPageFG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-khodam-girls1/:id"
        element={
          <ProtectedRoute>
            <AddPageFG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/list-makhdom-girls1"
        element={
          <ProtectedRoute>
            <ListMakhdomFG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-makhdom-girls1/:id"
        element={
          <ProtectedRoute>
            <SingleMakhdomFG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-makhdom-girls1"
        element={
          <ProtectedRoute>
            <AddMakhdomFG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-makhdom-girls1/:id"
        element={
          <ProtectedRoute>
            <AddMakhdomFG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/SecondGirls"
        element={
          <ProtectedRoute>
            <SecondGirls />
          </ProtectedRoute>
        }
      />
      <Route
        path="/list-khodam-girls2"
        element={
          <ProtectedRoute>
            <List5odamSG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-khodam-girls2/:id"
        element={
          <ProtectedRoute>
            <Single5odamSG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-khodam-girls2"
        element={
          <ProtectedRoute>
            <AddPageSG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-khodam-girls2/:id"
        element={
          <ProtectedRoute>
            <AddPageSG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/list-makhdom-girls2"
        element={
          <ProtectedRoute>
            <ListMakhdomSG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-makhdom-girls2/:id"
        element={
          <ProtectedRoute>
            <SingleMakhdomSG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-makhdom-girls2"
        element={
          <ProtectedRoute>
            <AddMakhdomSG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-makhdom-girls2/:id"
        element={
          <ProtectedRoute>
            <AddMakhdomSG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ThirdGirls"
        element={
          <ProtectedRoute>
            <ThirdGirls />
          </ProtectedRoute>
        }
      />
      <Route
        path="/list-khodam-girls3"
        element={
          <ProtectedRoute>
            <List5odamTG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-khodam-girls3/:id"
        element={
          <ProtectedRoute>
            <Single5odamTG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-khodam-girls3"
        element={
          <ProtectedRoute>
            <AddPageTG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-khodam-girls3/:id"
        element={
          <ProtectedRoute>
            <AddPageTG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/list-makhdom-girls3"
        element={
          <ProtectedRoute>
            <ListMakhdomTG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-makhdom-girls3/:id"
        element={
          <ProtectedRoute>
            <SingleMakhdomTG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-makhdom-girls3"
        element={
          <ProtectedRoute>
            <AddMakhdomTG />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-makhdom-girls3/:id"
        element={
          <ProtectedRoute>
            <AddMakhdomTG />
          </ProtectedRoute>
        }
      />

      <Route
        path="/list-khodam"
        element={
          <ProtectedRoute>
            <List5odam />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-khodam/:id"
        element={
          <ProtectedRoute>
            <Single5odam />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add"
        element={
          <ProtectedRoute>
            <AddPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit/:id"
        element={
          <ProtectedRoute>
            <AddPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/list-makhdom"
        element={
          <ProtectedRoute>
            <ListMakhdom />
          </ProtectedRoute>
        }
      />
      <Route
        path="/single-makhdom/:id"
        element={
          <ProtectedRoute>
            <SingleMakhdom />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-makhdom"
        element={
          <ProtectedRoute>
            <AddMakhdom />
          </ProtectedRoute>
        }
      />
      <Route
        path="/edit-makhdom/:id"
        element={
          <ProtectedRoute>
            <AddMakhdom />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
