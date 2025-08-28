"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { db } from "@/lib/firebase"
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy, getDoc } from "firebase/firestore"
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage"

export default function AdminPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [isAdmin, setIsAdmin] = useState(false)
  const [activeTab, setActiveTab] = useState("products")
  const [isLoading, setIsLoading] = useState(true)
  const [products, setProducts] = useState<any[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    gender: "men",
    badge: "",
    discount: "",
  })
  const [image1File, setImage1File] = useState<File | null>(null)
  const [image2File, setImage2File] = useState<File | null>(null)
  const [image1Preview, setImage1Preview] = useState("")
  const [image2Preview, setImage2Preview] = useState("")
  const [editingProduct, setEditingProduct] = useState<any>(null)
  const [uploadError, setUploadError] = useState("")
  const [bulkEditMode, setBulkEditMode] = useState(false)
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])

  const [adminError, setAdminError] = useState("")
  useEffect(() => {
    const checkAdmin = async () => {
      console.log("Admin check: loading:", loading, "user:", user)
      if (!loading && !user) {
        setAdminError("You are not logged in. Please log in to access the admin dashboard.")
        router.push("/login")
        return
      }
      if (user) {
        // Check Firestore for admin role
        const userDoc = await getDoc(doc(db, "users", user.uid))
        console.log("Firestore userDoc:", userDoc.exists() ? userDoc.data() : null)
        if (userDoc.exists() && userDoc.data().role === "admin") {
          setIsAdmin(true)
          fetchProducts()
        } else {
          setAdminError("Access denied: You do not have admin privileges.")
          router.push("/")
        }
      }
    }
    checkAdmin()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, loading, router])

  const fetchProducts = async () => {
    try {
      setIsLoading(true)
      setUploadError("")
      const productsCollection = collection(db, "products")
      const productsQuery = query(productsCollection, orderBy("createdAt", "desc"))
      const productsSnapshot = await getDocs(productsQuery)
      const productsList = productsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      setProducts(productsList)
    } catch (error) {
      console.error("Error fetching products:", error)
      setUploadError("Failed to fetch products. Please refresh the page.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, imageNum: number) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]

      // Validate file type
      if (!file.type.startsWith("image/")) {
        setUploadError("Please select a valid image file.")
        return
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setUploadError("Image size should be less than 5MB.")
        return
      }

      setUploadError("")

      if (imageNum === 1) {
        setImage1File(file)
        setImage1Preview(URL.createObjectURL(file))
      } else {
        setImage2File(file)
        setImage2Preview(URL.createObjectURL(file))
      }
    }
  }

  const uploadImage = async (file: File, path: string) => {
    try {
      const storage = getStorage()
      const storageRef = ref(storage, path)
      const uploadTask = uploadBytesResumable(storageRef, file)

      return new Promise<string>((resolve, reject) => {
        uploadTask.on(
          "state_changed",
          (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100
            setUploadProgress(progress)
          },
          (error) => {
            console.error("Upload error:", error)
            setUploadError(`Upload failed: ${error.message}`)
            reject(error)
          },
          async () => {
            try {
              const downloadURL = await getDownloadURL(uploadTask.snapshot.ref)
              resolve(downloadURL)
            } catch (error) {
              console.error("Get download URL error:", error)
              setUploadError("Failed to get image URL after upload.")
              reject(error)
            }
          },
        )
      })
    } catch (error) {
      console.error("Upload initialization error:", error)
      setUploadError("Failed to initialize image upload.")
      throw error
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploadError("")

    if (!image1File || !image2File) {
      setUploadError("Please select both images before submitting.")
      return
    }

    if (!formData.name.trim() || !formData.price || !formData.description.trim()) {
      setUploadError("Please fill in all required fields.")
      return
    }

    setIsUploading(true)
    setUploadProgress(0)

    try {
      // Upload images with unique timestamps
      const timestamp = Date.now()
      const randomId = Math.random().toString(36).substring(7)

      const image1URL = await uploadImage(image1File, `products/${timestamp}_${randomId}_1`)
      const image2URL = await uploadImage(image2File, `products/${timestamp}_${randomId}_2`)

      // Create product object
      const productData = {
        name: formData.name.trim(),
        price: Number.parseFloat(formData.price),
        description: formData.description.trim(),
        gender: formData.gender,
        image1: image1URL,
        image2: image2URL,
        ...(formData.badge && { badge: formData.badge }),
        ...(formData.discount && { discount: Number.parseInt(formData.discount) }),
        createdAt: new Date().toISOString(),
      }

      // Add to Firestore
      await addDoc(collection(db, "products"), productData)

      // Reset form
      resetForm()

      // Refresh products list
      await fetchProducts()

      alert("Product added successfully!")
    } catch (error) {
      console.error("Error adding product:", error)
      setUploadError("Failed to add product. Please try again.")
    } finally {
      setIsUploading(false)
      setUploadProgress(0)
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      description: "",
      gender: "men",
      badge: "",
      discount: "",
    })
    setImage1File(null)
    setImage2File(null)
    setImage1Preview("")
    setImage2Preview("")
    setEditingProduct(null)
    setUploadError("")
  }

  const handleDeleteProduct = async (productId: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteDoc(doc(db, "products", productId))
        await fetchProducts()
        alert("Product deleted successfully!")
      } catch (error) {
        console.error("Error deleting product:", error)
        setUploadError("Failed to delete product. Please try again.")
      }
    }
  }

  const handleEditProduct = (product: any) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      price: product.price.toString(),
      description: product.description || "",
      gender: product.gender || "men",
      badge: product.badge || "",
      discount: product.discount ? product.discount.toString() : "",
    })
    setImage1Preview(product.image1)
    setImage2Preview(product.image2)
    setUploadError("")
  }

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    setUploadError("")

    if (!editingProduct) return

    if (!formData.name.trim() || !formData.price || !formData.description.trim()) {
      setUploadError("Please fill in all required fields.")
      return
    }

    setIsUploading(true)
    setUploadProgress(0)

    try {
      let image1URL = editingProduct.image1
      let image2URL = editingProduct.image2

      // Upload new images if selected
      if (image1File) {
        const timestamp = Date.now()
        const randomId = Math.random().toString(36).substring(7)
        image1URL = await uploadImage(image1File, `products/${timestamp}_${randomId}_1`)
      }

      if (image2File) {
        const timestamp = Date.now()
        const randomId = Math.random().toString(36).substring(7)
        image2URL = await uploadImage(image2File, `products/${timestamp}_${randomId}_2`)
      }

      // Update product object
      const productData = {
        name: formData.name.trim(),
        price: Number.parseFloat(formData.price),
        description: formData.description.trim(),
        gender: formData.gender,
        image1: image1URL,
        image2: image2URL,
        ...(formData.badge ? { badge: formData.badge } : { badge: null }),
        ...(formData.discount ? { discount: Number.parseInt(formData.discount) } : { discount: null }),
        updatedAt: new Date().toISOString(),
      }

      // Update in Firestore
      await updateDoc(doc(db, "products", editingProduct.id), productData)

      // Reset form
      resetForm()

      // Refresh products list
      await fetchProducts()

      alert("Product updated successfully!")
    } catch (error) {
      console.error("Error updating product:", error)
      setUploadError("Failed to update product. Please try again.")
    } finally {
      setIsUploading(false)
      setUploadProgress(0)
    }
  }

  // Bulk operations
  const handleBulkDelete = async () => {
    if (selectedProducts.length === 0) return

    if (window.confirm(`Are you sure you want to delete ${selectedProducts.length} products?`)) {
      try {
        setIsLoading(true)
        await Promise.all(selectedProducts.map((productId) => deleteDoc(doc(db, "products", productId))))
        setSelectedProducts([])
        setBulkEditMode(false)
        await fetchProducts()
        alert(`${selectedProducts.length} products deleted successfully!`)
      } catch (error) {
        console.error("Error deleting products:", error)
        setUploadError("Failed to delete products. Please try again.")
      } finally {
        setIsLoading(false)
      }
    }
  }

  const toggleProductSelection = (productId: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    )
  }

  if (loading || isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (adminError) {
    return <div className="min-h-screen flex items-center justify-center text-red-600 text-lg">{adminError}</div>
  }

  if (!user || !isAdmin) {
    return <div className="min-h-screen flex items-center justify-center">Access Denied</div>
  }

  return (
    <div className="min-h-screen bg-gray-100 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
        {/* Product Upload/Edit Form */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">{editingProduct ? "Edit Product" : "Add New Product"}</h2>
          <form onSubmit={editingProduct ? handleUpdateProduct : handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="name" value={formData.name} onChange={handleInputChange} placeholder="Product Name" className="p-2 border rounded" required />
            <input name="price" value={formData.price} onChange={handleInputChange} placeholder="Price" className="p-2 border rounded" required type="number" min="0" />
            <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Description" className="p-2 border rounded md:col-span-2" required />
            <select name="gender" value={formData.gender} onChange={handleInputChange} className="p-2 border rounded">
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="unisex">Unisex</option>
            </select>
            <input name="badge" value={formData.badge} onChange={handleInputChange} placeholder="Badge (optional)" className="p-2 border rounded" />
            <input name="discount" value={formData.discount} onChange={handleInputChange} placeholder="Discount (%)" className="p-2 border rounded" type="number" min="0" max="100" />
            <div>
              <label className="block mb-1">Image 1</label>
              <input type="file" accept="image/*" onChange={e => handleImageChange(e, 1)} />
              {image1Preview && <img src={image1Preview} alt="Preview 1" className="mt-2 w-24 h-24 object-cover rounded" />}
            </div>
            <div>
              <label className="block mb-1">Image 2</label>
              <input type="file" accept="image/*" onChange={e => handleImageChange(e, 2)} />
              {image2Preview && <img src={image2Preview} alt="Preview 2" className="mt-2 w-24 h-24 object-cover rounded" />}
            </div>
            <div className="md:col-span-2 flex gap-4 mt-4">
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded" disabled={isUploading}>
                {editingProduct ? (isUploading ? "Updating..." : "Update Product") : (isUploading ? "Uploading..." : "Add Product")}
              </button>
              {editingProduct && (
                <button type="button" className="px-4 py-2 bg-gray-400 text-white rounded" onClick={resetForm} disabled={isUploading}>
                  Cancel
                </button>
              )}
            </div>
            {uploadError && <div className="md:col-span-2 text-red-500 mt-2">{uploadError}</div>}
            {isUploading && <div className="md:col-span-2 text-blue-500 mt-2">Uploading: {Math.round(uploadProgress)}%</div>}
          </form>
        </div>
        {/* Product List */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Product Inventory</h2>
          {products.length === 0 ? (
            <div className="text-gray-500">No products found.</div>
          ) : (
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2">Name</th>
                  <th className="p-2">Price</th>
                  <th className="p-2">Gender</th>
                  <th className="p-2">Badge</th>
                  <th className="p-2">Discount</th>
                  <th className="p-2">Image 1</th>
                  <th className="p-2">Image 2</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id} className="border-t">
                    <td className="p-2">{product.name}</td>
                    <td className="p-2">₹{product.price}</td>
                    <td className="p-2">{product.gender}</td>
                    <td className="p-2">{product.badge || "-"}</td>
                    <td className="p-2">{product.discount ? `${product.discount}%` : "-"}</td>
                    <td className="p-2">{product.image1 && <img src={product.image1} alt="img1" className="w-12 h-12 object-cover rounded" />}</td>
                    <td className="p-2">{product.image2 && <img src={product.image2} alt="img2" className="w-12 h-12 object-cover rounded" />}</td>
                    <td className="p-2 flex gap-2">
                      <button className="px-2 py-1 bg-yellow-500 text-white rounded" onClick={() => handleEditProduct(product)}>Edit</button>
                      <button className="px-2 py-1 bg-red-600 text-white rounded" onClick={() => handleDeleteProduct(product.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}
