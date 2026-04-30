import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Dashboard from './Dashboard'
import StockManagement from './StockManagement'
import ProductManagement from './ProductManagement'
import AddProduct from './AddProduct'
import UserManagement from './UserManagement'
import HeroSectionManagement from './HeroSectionManagement'

function HomePage() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Sidebar>
            <Dashboard />
          </Sidebar>
        }
      />
      <Route
        path="/dashboard"
        element={
          <Sidebar>
            <Dashboard />
          </Sidebar>
        }
      />
      <Route
        path="/stock"
        element={
          <Sidebar>
            <StockManagement />
          </Sidebar>
        }
      />
      <Route
        path="/products"
        element={
          <Sidebar>
            <ProductManagement />
          </Sidebar>
        }
      />
      <Route
        path="/add-product"
        element={
          <Sidebar>
            <AddProduct />
          </Sidebar>
        }
      />
      <Route
        path="/users"
        element={
          <Sidebar>
            <UserManagement />
          </Sidebar>
        }
      />
      <Route
        path="/hero"
        element={
          <Sidebar>
            <HeroSectionManagement />
          </Sidebar>
        }
      />
    </Routes>
  )
}

export default HomePage