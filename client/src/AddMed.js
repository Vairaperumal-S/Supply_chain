// import React, { useState, useEffect } from "react";
// import { useHistory } from "react-router-dom";
// import Web3 from "web3";
// import SupplyChainABI from "./artifacts/SupplyChain.json";

// function AddMed() {
//   const history = useHistory();
//   useEffect(() => {
//     loadWeb3();
//     loadBlockchaindata();
//   }, []);

//   const [currentaccount, setCurrentaccount] = useState("");
//   const [loader, setloader] = useState(true);
//   const [SupplyChain, setSupplyChain] = useState();
//   const [MED, setMED] = useState();
//   const [MedName, setMedName] = useState();
//   const [MedDes, setMedDes] = useState();
//   const [MedStage, setMedStage] = useState();

//   const loadWeb3 = async () => {
//     if (window.ethereum) {
//       window.web3 = new Web3(window.ethereum);
//       await window.ethereum.enable();
//     } else if (window.web3) {
//       window.web3 = new Web3(window.web3.currentProvider);
//     } else {
//       window.alert(
//         "Non-Ethereum browser detected. You should consider trying MetaMask!"
//       );
//     }
//   };

//   const loadBlockchaindata = async () => {
//     setloader(true);
//     const web3 = window.web3;
//     const accounts = await web3.eth.getAccounts();
//     const account = accounts[0];
//     setCurrentaccount(account);
//     const networkId = await web3.eth.net.getId();
//     const networkData = SupplyChainABI.networks[networkId];
//     if (networkData) {
//       const supplychain = new web3.eth.Contract(
//         SupplyChainABI.abi,
//         networkData.address
//       );
//       setSupplyChain(supplychain);
//       var i;
//       const medCtr = await supplychain.methods.medicineCtr().call();
//       const med = {};
//       const medStage = [];
//       for (i = 0; i < medCtr; i++) {
//         med[i] = await supplychain.methods.MedicineStock(i + 1).call();
//         medStage[i] = await supplychain.methods.showStage(i + 1).call();
//       }
//       setMED(med);
//       setMedStage(medStage);
//       setloader(false);
//     } else {
//       window.alert("The smart contract is not deployed to current network");
//     }
//   };
//   if (loader) {
//     return (
//       <div>
//         <h1 className="wait">Loading...</h1>
//       </div>
//     );
//   }
//   const redirect_to_home = () => {
//     history.push("/");
//   };
//   const handlerChangeNameMED = (event) => {
//     setMedName(event.target.value);
//   };
//   const handlerChangeDesMED = (event) => {
//     setMedDes(event.target.value);
//   };
//   const handlerSubmitMED = async (event) => {
//     event.preventDefault();
//     try {
//       var reciept = await SupplyChain.methods
//         .addMedicine(MedName, MedDes)
//         .send({ from: currentaccount });
//       if (reciept) {
//         loadBlockchaindata();
//       }
//     } catch (err) {
//       alert("An error occured!!!");
//     }
//   };
//   return (
//     <div>
//       <span>
//         <b>Current Account Address:</b> {currentaccount}
//       </span>
//       <span
//         onClick={redirect_to_home}
//         className="btn btn-outline-danger btn-sm"
//       >
//         {" "}
//         HOME
//       </span>
//       <br />
//       <h5>Add Goods Order:</h5>
//       <form onSubmit={handlerSubmitMED}>
//         <input
//           className="form-control-sm"
//           type="text"
//           onChange={handlerChangeNameMED}
//           placeholder="Goods Name"
//           required
//         />
//         <input
//           className="form-control-sm"
//           type="text"
//           onChange={handlerChangeDesMED}
//           placeholder="Goods Description"
//           required
//         />
//         <button
//           className="btn btn-outline-success btn-sm"
//           onSubmit={handlerSubmitMED}
//         >
//           Order
//         </button>
//       </form>
//       <br />
//       <h5>Ordered Goods:</h5>
//       <table className="table table-bordered">
//         <thead>
//           <tr>
//             <th scope="col">ID</th>
//             <th scope="col">Name</th>
//             <th scope="col">Description</th>
//             <th scope="col">Current Stage</th>
//           </tr>
//         </thead>
//         <tbody>
//           {Object.keys(MED).map(function (key) {
//             return (
//               <tr key={key}>
//                 <td>{MED[key].id}</td>
//                 <td>{MED[key].name}</td>
//                 <td>{MED[key].description}</td>
//                 <td>{MedStage[key]}</td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default AddMed;







// import React, { useState, useEffect } from "react";
// import { useHistory } from "react-router-dom";
// import Web3 from "web3";
// import SupplyChainABI from "./artifacts/SupplyChain.json";

// function AddMed() {
//   const history = useHistory();

//   /* ---------------- BLOCKCHAIN STATE ---------------- */
//   const [currentaccount, setCurrentaccount] = useState("");
//   const [SupplyChain, setSupplyChain] = useState(null);
//   const [loader, setLoader] = useState(true);

//   const [MED, setMED] = useState({});
//   const [MedStage, setMedStage] = useState([]);

//   /* ---------------- UI PRODUCT STATE (OFF-CHAIN) ---------------- */
//   const [products, setProducts] = useState([]);
//   const [productName, setProductName] = useState("");
//   const [productDesc, setProductDesc] = useState("");
//   const [imagePreview, setImagePreview] = useState(null);

//   /* ---------------- INIT ---------------- */
//   useEffect(() => {
//     const init = async () => {
//       await loadWeb3();
//       await loadBlockchaindata();
//     };
//     init();
//   }, []);

//   /* ---------------- WEB3 ---------------- */
//   const loadWeb3 = async () => {
//     if (window.ethereum) {
//       window.web3 = new Web3(window.ethereum);
//       await window.ethereum.request({ method: "eth_requestAccounts" });
//     } else {
//       alert("Please install MetaMask");
//     }
//   };

//   /* ---------------- BLOCKCHAIN DATA ---------------- */
//   const loadBlockchaindata = async () => {
//     setLoader(true);
//     const web3 = window.web3;

//     const accounts = await web3.eth.getAccounts();
//     setCurrentaccount(accounts[0]);

//     const networkId = await web3.eth.net.getId();
//     const networkData = SupplyChainABI.networks[networkId];

//     if (!networkData) {
//       alert("Smart contract not deployed to current network");
//       return;
//     }

//     const supplychain = new web3.eth.Contract(
//       SupplyChainABI.abi,
//       networkData.address
//     );
//     setSupplyChain(supplychain);

//     const medCtr = await supplychain.methods.medicineCtr().call();
//     const med = {};
//     const stage = [];

//     for (let i = 0; i < medCtr; i++) {
//       med[i] = await supplychain.methods.MedicineStock(i + 1).call();
//       stage[i] = await supplychain.methods.showStage(i + 1).call();
//     }

//     setMED(med);
//     setMedStage(stage);
//     setLoader(false);
//   };

//   /* ---------------- IMAGE PREVIEW ---------------- */
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setImagePreview(reader.result);
//     };
//     reader.readAsDataURL(file);
//   };

//   /* ---------------- ADD PRODUCT (UI ONLY) ---------------- */
//   const addProductToUI = (e) => {
//     e.preventDefault();

//     const newProduct = {
//       id: Date.now(),
//       name: productName,
//       description: productDesc,
//       image: imagePreview
//     };

//     setProducts((prev) => [...prev, newProduct]);

//     setProductName("");
//     setProductDesc("");
//     setImagePreview(null);
//   };

//   /* ---------------- ORDER PRODUCT (BLOCKCHAIN) ---------------- */
//   const orderProduct = async (product) => {
//     if (!SupplyChain) {
//       alert("Contract not loaded yet");
//       return;
//     }

//     try {
//       console.log("Ordering:", product.name);
//       console.log("From:", currentaccount);

//       await SupplyChain.methods
//         .addMedicine(product.name, product.description)
//         .send({ from: currentaccount });

//       loadBlockchaindata();
//     } catch (err) {
//       console.error("ORDER ERROR:", err);
//       alert(err.message || "Transaction failed");
//     }
//   };

//   if (loader) {
//     return <h3>Loading...</h3>;
//   }

//   return (
//     <div className="container mt-3">
//       <b>Current Account:</b> {currentaccount}

//       <button
//         className="btn btn-outline-danger btn-sm float-end"
//         onClick={() => history.push("/")}
//       >
//         HOME
//       </button>

//       <hr />

//       {/* ---------------- ADD PRODUCT FORM ---------------- */}
//       <h5>Add Product (UI Only)</h5>

//       <form onSubmit={addProductToUI} style={{ width: "320px" }}>
//         <input
//           className="form-control-sm mb-2"
//           placeholder="Product Name"
//           value={productName}
//           onChange={(e) => setProductName(e.target.value)}
//           required
//         />

//         <input
//           className="form-control-sm mb-2"
//           placeholder="Product Description"
//           value={productDesc}
//           onChange={(e) => setProductDesc(e.target.value)}
//           required
//         />

//         <input
//           className="form-control-sm mb-2"
//           type="file"
//           accept="image/*"
//           onChange={handleImageChange}
//           required
//         />

//         {imagePreview && (
//           <img
//             src={imagePreview}
//             alt="preview"
//             style={{
//               width: "100%",
//               height: "160px",
//               objectFit: "cover",
//               border: "1px solid #ccc",
//               borderRadius: "6px",
//               marginBottom: "10px"
//             }}
//           />
//         )}

//         <button className="btn btn-outline-primary btn-sm" type="submit">
//           Add Product
//         </button>
//       </form>

//       <hr />

//       {/* ---------------- PRODUCT CATALOG ---------------- */}
//       <h5>Product Catalog (Order from here)</h5>

//       <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
//         {products.map((p) => (
//           <div
//             key={p.id}
//             style={{
//               width: "220px",
//               border: "1px solid #ccc",
//               padding: "10px",
//               borderRadius: "8px"
//             }}
//           >
//             <img
//               src={p.image}
//               alt={p.name}
//               style={{
//                 width: "100%",
//                 height: "140px",
//                 objectFit: "cover",
//                 borderRadius: "6px"
//               }}
//             />

//             <p><b>{p.name}</b></p>
//             <p style={{ fontSize: "12px" }}>{p.description}</p>

//             <button
//               type="button"
//               className="btn btn-outline-success btn-sm"
//               onClick={() => orderProduct(p)}
//             >
//               Order
//             </button>
//           </div>
//         ))}
//       </div>

//       <hr />

//       {/* ---------------- ORDERED GOODS (ON-CHAIN) ---------------- */}
//       <h5>Ordered Goods (Blockchain)</h5>

//       <table className="table table-bordered">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Description</th>
//             <th>Current Stage</th>
//           </tr>
//         </thead>
//         <tbody>
//           {Object.keys(MED).map((key) => (
//             <tr key={key}>
//               <td>{MED[key].id}</td>
//               <td>{MED[key].name}</td>
//               <td>{MED[key].description}</td>
//               <td>{MedStage[key]}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default AddMed;











// import React, { useState, useEffect } from "react";
// import { useHistory, useLocation } from "react-router-dom";
// import Web3 from "web3";
// import SupplyChainABI from "./artifacts/SupplyChain.json";

// function AddMed() {
//   const history = useHistory();
//   const location = useLocation();

//   const query = new URLSearchParams(location.search);
//   const mode = query.get("mode"); // add | order

//   /* ---------------- BLOCKCHAIN STATE ---------------- */
//   const [currentaccount, setCurrentaccount] = useState("");
//   const [accounts, setAccounts] = useState([]);
//   const [owner, setOwner] = useState("");
//   const [SupplyChain, setSupplyChain] = useState(null);
//   const [loader, setLoader] = useState(true);

//   const [MED, setMED] = useState({});
//   const [MedStage, setMedStage] = useState([]);

//   /* ---------------- PRODUCT STATE (UI ONLY) ---------------- */
//   const [products, setProducts] = useState(
//     JSON.parse(localStorage.getItem("products")) || []
//   );
//   const [productName, setProductName] = useState("");
//   const [productDesc, setProductDesc] = useState("");
//   const [imageFile, setImageFile] = useState(null); // ✅ FILE ONLY

//   /* ---------------- INIT ---------------- */
//   useEffect(() => {
//     const init = async () => {
//       await loadWeb3();
//       await loadBlockchaindata();
//     };
//     init();
//   }, []);

//   /* ---------------- WEB3 ---------------- */
//   const loadWeb3 = async () => {
//     if (window.ethereum) {
//       window.web3 = new Web3(window.ethereum);
//       await window.ethereum.request({ method: "eth_requestAccounts" });
//     } else {
//       alert("Please install MetaMask");
//     }
//   };

//   /* ---------------- BLOCKCHAIN DATA ---------------- */
//   const loadBlockchaindata = async () => {
//     const web3 = window.web3;

//     const accs = await web3.eth.getAccounts();
//     setAccounts(accs);
//     setCurrentaccount(accs[0]);

//     const networkId = await web3.eth.net.getId();
//     const networkData = SupplyChainABI.networks[networkId];
//     if (!networkData) {
//       alert("Smart contract not deployed");
//       return;
//     }

//     const supplychain = new web3.eth.Contract(
//       SupplyChainABI.abi,
//       networkData.address
//     );

//     setSupplyChain(supplychain);
//     setOwner(await supplychain.methods.Owner().call());

//     const medCtr = await supplychain.methods.medicineCtr().call();
//     const med = {};
//     const stage = [];

//     for (let i = 0; i < medCtr; i++) {
//       med[i] = await supplychain.methods.MedicineStock(i + 1).call();
//       stage[i] = await supplychain.methods.showStage(i + 1).call();
//     }

//     setMED(med);
//     setMedStage(stage);
//     setLoader(false);
//   };

//   /* ---------------- ROLE CHECKS ---------------- */
//   const isAdmin = currentaccount === owner;

//   const isSupplyRole =
//     currentaccount === accounts[1] ||
//     currentaccount === accounts[2] ||
//     currentaccount === accounts[3] ||
//     currentaccount === accounts[4];

//   const isCustomer = !isAdmin && !isSupplyRole;

//   /* ---------------- ADD PRODUCT (ADMIN ONLY) ---------------- */
//   const addProductToUI = (e) => {
//     e.preventDefault();

//     if (!imageFile) {
//       alert("Please select an image");
//       return;
//     }

//     const newProduct = {
//       id: Date.now(),
//       name: productName,
//       description: productDesc,
//       image: imageFile.name // ✅ ONLY filename
//     };

//     const updated = [...products, newProduct];
//     setProducts(updated);
//     localStorage.setItem("products", JSON.stringify(updated));

//     setProductName("");
//     setProductDesc("");
//     setImageFile(null);
//   };

//   /* ---------------- ORDER PRODUCT (CUSTOMER ONLY) ---------------- */
//   const orderProduct = async (product) => {
//     try {
//       await SupplyChain.methods
//         .addMedicine(product.name, product.description)
//         .send({ from: currentaccount });

//       loadBlockchaindata();
//     } catch (err) {
//       alert("Transaction failed");
//     }
//   };

//   if (loader) return <h3>Loading...</h3>;

//   return (
//     <div className="container mt-3">
//       <b>Current Account:</b> {currentaccount}

//       <button
//         className="btn btn-outline-danger btn-sm float-end"
//         onClick={() => history.push("/")}
//       >
//         HOME
//       </button>

//       <hr />

//       {/* ================= ADD PRODUCT MODE ================= */}
//       {mode === "add" && (
//         <>
//           {isAdmin ? (
//             <>
//               <h5>Add Product (Admin Only)</h5>

//               <form onSubmit={addProductToUI} style={{ width: "320px" }}>
//                 <input
//                   className="form-control-sm mb-2"
//                   placeholder="Product Name"
//                   value={productName}
//                   onChange={(e) => setProductName(e.target.value)}
//                   required
//                 />

//                 <input
//                   className="form-control-sm mb-2"
//                   placeholder="Product Description"
//                   value={productDesc}
//                   onChange={(e) => setProductDesc(e.target.value)}
//                   required
//                 />

//                 <input
//                   className="form-control-sm mb-2"
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => setImageFile(e.target.files[0])}
//                   required
//                 />

//                 <button className="btn btn-outline-primary btn-sm">
//                   Add Product
//                 </button>
//               </form>
//             </>
//           ) : (
//             <h5 style={{ color: "red" }}>
//               Only Admin can add products
//             </h5>
//           )}
//         </>
//       )}

//       {/* ================= ORDER GOODS MODE ================= */}
//       {mode === "order" && (
//         <>
//           {isCustomer ? (
//             <>
//               <h5>Order Goods</h5>

//               <div className="order-grid">
//                 {products.map((p) => (
//                   <div className="product-card" key={p.id}>
//                     <img
//                       src={`/images/${p.image}`}
//                       alt={p.name}
//                       style={{
//                         width: "100%",
//                         height: "140px",
//                         objectFit: "cover"
//                       }}
//                     />
//                     <h6>{p.name}</h6>
//                     <p>{p.description}</p>
//                     <button onClick={() => orderProduct(p)}>
//                       Order
//                     </button>
//                   </div>
//                 ))}
//               </div>

//               <hr />

//               <h5>Ordered Goods (Blockchain)</h5>
//               <table className="table table-bordered">
//                 <thead>
//                   <tr>
//                     <th>ID</th>
//                     <th>Name</th>
//                     <th>Description</th>
//                     <th>Stage</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {Object.keys(MED).map((key) => (
//                     <tr key={key}>
//                       <td>{MED[key].id}</td>
//                       <td>{MED[key].name}</td>
//                       <td>{MED[key].description}</td>
//                       <td>{MedStage[key]}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </>
//           ) : (
//             <h5 style={{ color: "red" }}>
//               Only customers can order goods
//             </h5>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// export default AddMed;



// import React, { useState, useEffect } from "react";
// import { useHistory, useLocation } from "react-router-dom";
// import Web3 from "web3";
// import SupplyChainABI from "./artifacts/SupplyChain.json";

// function AddMed() {
//   const history = useHistory();
//   const location = useLocation();

//   const query = new URLSearchParams(location.search);
//   const mode = query.get("mode"); // add | order

//   /* ---------------- BLOCKCHAIN STATE ---------------- */
//   const [currentaccount, setCurrentaccount] = useState("");
//   const [accounts, setAccounts] = useState([]);
//   const [owner, setOwner] = useState("");
//   const [SupplyChain, setSupplyChain] = useState(null);
//   const [loader, setLoader] = useState(true);

//   const [MED, setMED] = useState({});
//   const [MedStage, setMedStage] = useState([]);

//   /* ---------------- PRODUCT STATE (UI ONLY) ---------------- */
//   const [products, setProducts] = useState(
//     JSON.parse(localStorage.getItem("products")) || []
//   );

//   const [productName, setProductName] = useState("");
//   const [productDesc, setProductDesc] = useState("");
//   const [imageFile, setImageFile] = useState(null);

//   /* ---------------- INIT ---------------- */
//   useEffect(() => {
//     const init = async () => {
//       await loadWeb3();
//       await loadBlockchainData();
//     };
//     init();
//   }, []);

//   /* ---------------- WEB3 ---------------- */
//   const loadWeb3 = async () => {
//     if (window.ethereum) {
//       window.web3 = new Web3(window.ethereum);
//       await window.ethereum.request({ method: "eth_requestAccounts" });
//     } else {
//       alert("Please install MetaMask");
//     }
//   };

//   /* ---------------- BLOCKCHAIN DATA ---------------- */
//   const loadBlockchainData = async () => {
//     const web3 = window.web3;

//     const accs = await web3.eth.getAccounts();
//     setAccounts(accs);
//     setCurrentaccount(accs[0]);

//     const networkId = await web3.eth.net.getId();
//     const networkData = SupplyChainABI.networks[networkId];
//     if (!networkData) {
//       alert("Smart contract not deployed");
//       return;
//     }

//     const supplychain = new web3.eth.Contract(
//       SupplyChainABI.abi,
//       networkData.address
//     );

//     setSupplyChain(supplychain);
//     setOwner(await supplychain.methods.Owner().call());

//     const medCtr = await supplychain.methods.medicineCtr().call();
//     const med = {};
//     const stage = [];

//     for (let i = 0; i < medCtr; i++) {
//       med[i] = await supplychain.methods.MedicineStock(i + 1).call();
//       stage[i] = await supplychain.methods.showStage(i + 1).call();
//     }

//     setMED(med);
//     setMedStage(stage);
//     setLoader(false);
//   };

//   /* ---------------- ROLE CHECKS ---------------- */
//   const isAdmin = currentaccount === owner;

//   const isSupplyRole =
//     currentaccount === accounts[1] ||
//     currentaccount === accounts[2] ||
//     currentaccount === accounts[3] ||
//     currentaccount === accounts[4];

//   const isCustomer = !isAdmin && !isSupplyRole;

//   /* ---------------- ADD PRODUCT (ADMIN ONLY, UI) ---------------- */
//   const addProductToUI = (e) => {
//     e.preventDefault();

//     if (!imageFile) {
//       alert("Please select an image");
//       return;
//     }

//     const newProduct = {
//       id: Date.now(),
//       name: productName,
//       description: productDesc,
//       image: imageFile.name
//     };

//     const updated = [...products, newProduct];
//     setProducts(updated);
//     localStorage.setItem("products", JSON.stringify(updated));

//     setProductName("");
//     setProductDesc("");
//     setImageFile(null);
//   };

//   /* ---------------- PLACE BLOCKCHAIN ORDER (ADMIN ONLY) ---------------- */
//   const adminPlaceOrder = async (product) => {
//     try {
//       await SupplyChain.methods
//         .addMedicine(product.name, product.description)
//         .send({ from: currentaccount });

//       loadBlockchainData();
//     } catch (err) {
//       alert("Blockchain order failed");
//     }
//   };

//   /* ---------------- CUSTOMER ORDER (UI ONLY) ---------------- */
//   const customerOrder = () => {
//     alert(
//       "Order request submitted.\nAdmin will place the blockchain order."
//     );
//   };

//   if (loader) return <h3>Loading...</h3>;

//   return (
//     <div className="container mt-3">
//       <b>Current Account:</b> {currentaccount}

//       <button
//         className="btn btn-outline-danger btn-sm float-end"
//         onClick={() => history.push("/")}
//       >
//         HOME
//       </button>

//       <hr />

//       {/* ================= ADD PRODUCT MODE ================= */}
//       {mode === "add" && (
//         <>
//           {isAdmin ? (
//             <>
//               <h5>Add Product (Admin Only)</h5>

//               <form onSubmit={addProductToUI} style={{ width: "320px" }}>
//                 <input
//                   className="form-control-sm mb-2"
//                   placeholder="Product Name"
//                   value={productName}
//                   onChange={(e) => setProductName(e.target.value)}
//                   required
//                 />

//                 <input
//                   className="form-control-sm mb-2"
//                   placeholder="Product Description"
//                   value={productDesc}
//                   onChange={(e) => setProductDesc(e.target.value)}
//                   required
//                 />

//                 <input
//                   className="form-control-sm mb-2"
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => setImageFile(e.target.files[0])}
//                   required
//                 />

//                 <button className="btn btn-outline-primary btn-sm">
//                   Add Product
//                 </button>
//               </form>
//             </>
//           ) : (
//             <h5 style={{ color: "red" }}>
//               Only Admin can add products
//             </h5>
//           )}
//         </>
//       )}

//       {/* ================= ORDER GOODS MODE ================= */}
//       {mode === "order" && (
//         <>
//           <h5>Order Goods</h5>

//           <div className="order-grid">
//             {products.map((p) => (
//               <div className="product-card" key={p.id}>
//                 <img
//                   src={`/images/${p.image}`}
//                   alt={p.name}
//                   style={{
//                     width: "100%",
//                     height: "140px",
//                     objectFit: "cover"
//                   }}
//                 />

//                 <h6>{p.name}</h6>
//                 <p>{p.description}</p>

//                 {isAdmin && (
//                   <button onClick={() => adminPlaceOrder(p)}>
//                     Place Blockchain Order
//                   </button>
//                 )}

//                 {isCustomer && (
//                   <button onClick={customerOrder}>
//                     Order
//                   </button>
//                 )}

//                 {isSupplyRole && (
//                   <button disabled>
//                     Not allowed
//                   </button>
//                 )}
//               </div>
//             ))}
//           </div>

//           <hr />

//           <h5>Ordered Goods (Blockchain)</h5>
//           <table className="table table-bordered">
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>Description</th>
//                 <th>Stage</th>
//               </tr>
//             </thead>
//             <tbody>
//               {Object.keys(MED).map((key) => (
//                 <tr key={key}>
//                   <td>{MED[key].id}</td>
//                   <td>{MED[key].name}</td>
//                   <td>{MED[key].description}</td>
//                   <td>{MedStage[key]}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </>
//       )}
//     </div>
//   );
// }

// export default AddMed;






// import React, { useState, useEffect } from "react";
// import { useHistory, useLocation } from "react-router-dom";
// import Web3 from "web3";
// import SupplyChainABI from "./artifacts/SupplyChain.json";

// function AddMed() {
//   const history = useHistory();
//   const location = useLocation();
//   const mode = new URLSearchParams(location.search).get("mode"); // add | order | approve

//   const [currentaccount, setCurrentaccount] = useState("");
//   const [accounts, setAccounts] = useState([]);
//   const [owner, setOwner] = useState("");
//   const [SupplyChain, setSupplyChain] = useState(null);
//   const [loader, setLoader] = useState(true);

//   /* ---------- UI PRODUCTS (OFF-CHAIN) ---------- */
//   const [products, setProducts] = useState(
//     JSON.parse(localStorage.getItem("products")) || []
//   );

//   const [productName, setProductName] = useState("");
//   const [productDesc, setProductDesc] = useState("");
//   const [imageFile, setImageFile] = useState(null);

//   /* ---------- BLOCKCHAIN DATA ---------- */
//   const [orders, setOrders] = useState([]);
//   const [MED, setMED] = useState({});
//   const [MedStage, setMedStage] = useState([]);

//   useEffect(() => {
//     init();
//   }, []);

//   const init = async () => {
//     await loadWeb3();
//     await loadBlockchain();
//   };

//   const loadWeb3 = async () => {
//     if (!window.ethereum) {
//       alert("Please install MetaMask");
//       return;
//     }
//     window.web3 = new Web3(window.ethereum);
//     await window.ethereum.request({ method: "eth_requestAccounts" });
//   };

//   const loadBlockchain = async () => {
//     const web3 = window.web3;
//     const accs = await web3.eth.getAccounts();
//     setAccounts(accs);
//     setCurrentaccount(accs[0]);

//     const networkId = await web3.eth.net.getId();
//     const deployed = SupplyChainABI.networks[networkId];
//     if (!deployed) {
//       alert("Contract not deployed");
//       return;
//     }

//     const contract = new web3.eth.Contract(
//       SupplyChainABI.abi,
//       deployed.address
//     );

//     setSupplyChain(contract);
//     setOwner(await contract.methods.Owner().call());

//     /* ---- Load Orders ---- */
//     const orderCount = await contract.methods.orderCtr().call();
//     const tempOrders = [];
//     for (let i = 1; i <= orderCount; i++) {
//       const o = await contract.methods.Orders(i).call();
//       tempOrders.push(o);
//     }
//     setOrders(tempOrders);

//     /* ---- Load Medicines ---- */
//     const medCtr = await contract.methods.medicineCtr().call();
//     const med = {};
//     const stage = [];

//     for (let i = 0; i < medCtr; i++) {
//       med[i] = await contract.methods.MedicineStock(i + 1).call();
//       stage[i] = await contract.methods.showStage(i + 1).call();
//     }

//     setMED(med);
//     setMedStage(stage);
//     setLoader(false);
//   };

//   /* ---------- ROLES ---------- */
//   const isAdmin = currentaccount === owner;
//   const isSupply =
//     currentaccount === accounts[1] ||
//     currentaccount === accounts[2] ||
//     currentaccount === accounts[3] ||
//     currentaccount === accounts[4];
//   const isCustomer = !isAdmin && !isSupply;

//   /* ---------- ADMIN ADD PRODUCT (UI ONLY) ---------- */
//   const addProduct = (e) => {
//     e.preventDefault();

//     const newProduct = {
//       id: Date.now(),
//       name: productName,
//       description: productDesc,
//       image: imageFile?.name
//     };

//     const updated = [...products, newProduct];
//     setProducts(updated);
//     localStorage.setItem("products", JSON.stringify(updated));

//     setProductName("");
//     setProductDesc("");
//     setImageFile(null);
//   };

//   /* ---------- CUSTOMER ORDER (BLOCKCHAIN) ---------- */
//   const customerOrder = async (product) => {
//     try {
//       await SupplyChain.methods
//         .placeOrder(product.name, product.description)
//         .send({ from: currentaccount });

//       alert("Order placed! Waiting for admin approval.");
//       loadBlockchain();
//     } catch (err) {
//       console.error(err);
//       alert("Transaction failed");
//     }
//   };

//   /* ---------- ADMIN APPROVE ORDER ---------- */
//   const approveOrder = async (orderId) => {
//     try {
//       await SupplyChain.methods
//         .approveOrder(orderId)
//         .send({ from: currentaccount });

//       alert("Order approved! Product added to supply chain.");
//       loadBlockchain();
//     } catch (err) {
//       console.error(err);
//       alert("Approval failed");
//     }
//   };

//   if (loader) return <h3>Loading...</h3>;

//   return (
//     <div className="page">
//       <div className="top-bar">
//         <span>Account: {currentaccount}</span>
//         <button onClick={() => history.push("/")}>Home</button>
//       </div>

//       {/* ================= ADD PRODUCT ================= */}
//       {mode === "add" && (
//         <>
//           {isAdmin ? (
//             <form className="form-card" onSubmit={addProduct}>
//               <h3>Add Product (Admin)</h3>
//               <input
//                 placeholder="Product Name"
//                 value={productName}
//                 onChange={(e) => setProductName(e.target.value)}
//                 required
//               />
//               <input
//                 placeholder="Description"
//                 value={productDesc}
//                 onChange={(e) => setProductDesc(e.target.value)}
//                 required
//               />
//               <input
//                 type="file"
//                 onChange={(e) => setImageFile(e.target.files[0])}
//                 required
//               />
//               <button>Add Product</button>
//             </form>
//           ) : (
//             <h3 className="error">Only admin can add products</h3>
//           )}
//         </>
//       )}

//       {/* ================= CUSTOMER ORDER ================= */}
//       {mode === "order" && (
//         <>
//           <h3>Order Goods</h3>
//           <div className="grid">
//             {products.map((p) => (
//               <div className="card" key={p.id}>
//                 <h4>{p.name}</h4>
//                 <p>{p.description}</p>

//                 {isCustomer ? (
//                   <button onClick={() => customerOrder(p)}>Order</button>
//                 ) : (
//                   <button disabled>Not Allowed</button>
//                 )}
//               </div>
//             ))}
//           </div>
//         </>
//       )}

//       {/* ================= ADMIN APPROVAL ================= */}
//       {mode === "approve" && isAdmin && (
//         <>
//           <h3>Approve Customer Orders</h3>

//           {orders.map((o) => (
//             <div className="card" key={o.id}>
//               <p><b>Order ID:</b> {o.id}</p>
//               <p><b>Product:</b> {o.name}</p>
//               <p><b>Customer:</b> {o.customer}</p>

//               {!o.fulfilled ? (
//                 <button onClick={() => approveOrder(o.id)}>
//                   Approve
//                 </button>
//               ) : (
//                 <button disabled>Approved</button>
//               )}
//             </div>
//           ))}
//         </>
//       )}
//     </div>
//   );
// }

// export default AddMed;


// import React, { useEffect, useState } from "react";
// import Web3 from "web3";
// import SupplyChainABI from "./artifacts/SupplyChain.json";
// import { useHistory, useLocation } from "react-router-dom";

// function AddMed() {
//   const history = useHistory();
//   const mode = new URLSearchParams(useLocation().search).get("mode");

//   /* ---------------- STATE ---------------- */
//   const [account, setAccount] = useState("");
//   const [contract, setContract] = useState(null);
//   const [owner, setOwner] = useState("");
//   const [loader, setLoader] = useState(true);

//   /* ---------- UI PRODUCTS (OFF-CHAIN) ---------- */
//   const [products, setProducts] = useState(
//     JSON.parse(localStorage.getItem("products")) || []
//   );

//   const [name, setName] = useState("");
//   const [desc, setDesc] = useState("");

//   const [price, setPrice] = useState("");
// const [image, setImage] = useState("");


//   /* ---------- BLOCKCHAIN DATA ---------- */
//   const [meds, setMeds] = useState([]);
//   const [stages, setStages] = useState([]);

//   /* ---------------- INIT ---------------- */
//   useEffect(() => {
//     load();
//   }, []);

//   const load = async () => {
//     if (!window.ethereum) {
//       alert("Please install MetaMask");
//       return;
//     }

//     const web3 = new Web3(window.ethereum);
//     await window.ethereum.request({ method: "eth_requestAccounts" });

//     const accs = await web3.eth.getAccounts();
//     setAccount(accs[0]);

//     const netId = await web3.eth.net.getId();
//     const deployed = SupplyChainABI.networks[netId];
//     if (!deployed) {
//       alert("Smart contract not deployed");
//       return;
//     }

//     const sc = new web3.eth.Contract(
//       SupplyChainABI.abi,
//       deployed.address
//     );

//     setContract(sc);
//     setOwner(await sc.methods.Owner().call());

//     /* ---- Load ordered medicines ---- */
//     const count = await sc.methods.medicineCtr().call();
//     const m = [];
//     const s = [];

//     for (let i = 1; i <= count; i++) {
//       m.push(await sc.methods.MedicineStock(i).call());
//       s.push(await sc.methods.showStage(i).call());
//     }

//     setMeds(m);
//     setStages(s);
//     setLoader(false);
//   };

//   /* ---------- ROLE ---------- */
//   const isAdmin = account === owner;

//   /* ---------- ADD PRODUCT (ADMIN – UI ONLY) ---------- */
//   // const addProduct = (e) => {
//   //   e.preventDefault();

//   //   const updated = [
//   //     ...products,
//   //     {
//   //       id: Date.now(),
//   //       name,
//   //       description: desc
//   //     }
//   //   ];

//   //   setProducts(updated);
//   //   localStorage.setItem("products", JSON.stringify(updated));

//   //   setName("");
//   //   setDesc("");
//   // };






//   const addProduct = (e) => {
//   e.preventDefault();

//   const updated = [
//     ...products,
//     {
//       id: Date.now(),
//       name,
//       description: desc,
//       price,
//       image
//     }
//   ];

//   setProducts(updated);
//   localStorage.setItem("products", JSON.stringify(updated));

//   setName("");
//   setDesc("");
//   setPrice("");
//   setImage("");
// };


//   /* ---------- CUSTOMER ORDER (BLOCKCHAIN) ---------- */
//   const orderProduct = async (product) => {
//     if (!contract) {
//       alert("Contract not loaded yet");
//       return;
//     }

//     try {
//       console.log("Ordering:", product.name);
//       console.log("From:", account);

//       await contract.methods
//         .orderProduct(product.name, product.description)
//         .send({
//           from: account,
//           gas: 300000
//         });

//       alert("Order placed successfully!");
//       await load(); // refresh blockchain data
//     } catch (err) {
//       console.error(err);
//       alert(err.message || "Transaction failed");
//     }
//   };

//   if (loader) return <h3>Loading...</h3>;

//   return (
//     <div style={{ padding: "20px" }}>
//       <p><b>Current Account:</b> {account}</p>
//       <button onClick={() => history.push("/")}>Home</button>

//       {/* ================= ADD PRODUCT ================= */}
//       {mode === "add" && (
//         <>
//           {isAdmin ? (
//            <form onSubmit={addProduct} className="form-card">
//   <h3>Add Product (Admin)</h3>

//   <input
//     placeholder="Product Name"
//     value={name}
//     onChange={(e) => setName(e.target.value)}
//     required
//   />

//   <input
//     placeholder="Description"
//     value={desc}
//     onChange={(e) => setDesc(e.target.value)}
//     required
//   />

//   <input
//     type="number"
//     placeholder="Price"
//     value={price}
//     onChange={(e) => setPrice(e.target.value)}
//     required
//   />

//   <input
//     type="file"
//     accept="image/*"
//     onChange={(e) => {
//       const reader = new FileReader();
//       reader.onload = () => setImage(reader.result);
//       reader.readAsDataURL(e.target.files[0]);
//     }}
//     required
//   />

//   <button>Add Product</button>
// </form>

//           ) : (
//             <h3 style={{ color: "red" }}>
//               Only admin can add products
//             </h3>
//           )}
//         </>
//       )}

//       {/* ================= ORDER GOODS ================= */}
//       {mode === "order" && (
//         <>
//           <h3>Order Goods</h3>

//           {products.map((p) => (
//             <div
//               key={p.id}
//               style={{
//                 border: "1px solid #ccc",
//                 margin: "10px",
//                 padding: "10px"
//               }}
//             >
//               <p><b>{p.name}</b></p>
//               <p>{p.description}</p>

//               {!isAdmin ? (
//                 <button onClick={() => orderProduct(p)}>
//                   Order
//                 </button>
//               ) : (
//                 <button disabled>
//                   Admin cannot order
//                 </button>
//               )}
//             </div>
//           ))}

//           <h3>Ordered Goods (Blockchain)</h3>

//           <table border="1" cellPadding="8">
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>Stage</th>
//               </tr>
//             </thead>
//             <tbody>
//               {meds.map((m, i) => (
//                 <tr key={i}>
//                   <td>{m.id}</td>
//                   <td>{m.name}</td>
//                   <td>{stages[i]}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </>
//       )}
//     </div>
//   );
// }

// export default AddMed;





import React, { useEffect, useState } from "react";
import Web3 from "web3";
import SupplyChainABI from "./artifacts/SupplyChain.json";
import { useHistory, useLocation } from "react-router-dom";

function AddMed() {
  const history = useHistory();
  const mode = new URLSearchParams(useLocation().search).get("mode");

  /* ---------------- STATE ---------------- */
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [owner, setOwner] = useState("");
  const [loader, setLoader] = useState(true);

  /* ---------- UI PRODUCTS (OFF-CHAIN) ---------- */
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  /* ---------- BLOCKCHAIN DATA ---------- */
  const [meds, setMeds] = useState([]);
  const [stages, setStages] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask");
      return;
    }

    const web3 = new Web3(window.ethereum);
    await window.ethereum.request({ method: "eth_requestAccounts" });

    const accs = await web3.eth.getAccounts();
    setAccount(accs[0]);

    const netId = await web3.eth.net.getId();
    const deployed = SupplyChainABI.networks[netId];
    if (!deployed) {
      alert("Smart contract not deployed");
      return;
    }

    const sc = new web3.eth.Contract(
      SupplyChainABI.abi,
      deployed.address
    );

    setContract(sc);
    setOwner(await sc.methods.Owner().call());

    const count = await sc.methods.medicineCtr().call();
    const m = [];
    const s = [];

    for (let i = 1; i <= count; i++) {
      m.push(await sc.methods.MedicineStock(i).call());
      s.push(await sc.methods.showStage(i).call());
    }

    setMeds(m);
    setStages(s);
    setLoader(false);
  };

  const isAdmin = account === owner;

  /* ---------- ADD PRODUCT (ADMIN – UI ONLY) ---------- */
  const addProduct = (e) => {
    e.preventDefault();

    const updated = [
      ...products,
      {
        id: Date.now(),
        name,
        description: desc,
        price,
        image
      }
    ];

    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));

    setName("");
    setDesc("");
    setPrice("");
    setImage("");
  };

  /* ---------- CUSTOMER ORDER (BLOCKCHAIN) ---------- */
  const orderProduct = async (product) => {
    if (!contract) return;

    try {
      await contract.methods
        .orderProduct(product.name, product.description)
        .send({
          from: account,
          gas: 300000
        });

      alert("Order placed successfully!");
      await load();
    } catch (err) {
      alert("Transaction failed");
    }
  };

  if (loader) return <h3>Loading...</h3>;

  return (
    <div className="page">
      <p><b>Current Account:</b> {account}</p>
      <button onClick={() => history.push("/")}>Home</button>

      {/* ================= ADD PRODUCT ================= */}
      {mode === "add" && (
        <>
          {isAdmin ? (
            <form onSubmit={addProduct} className="form-card">
              <h3>Add Product (Admin)</h3>

              <input
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                placeholder="Description"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />

            <input
  type="file"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setImage(imageUrl);
  }}
  required
/>


              <button>Add Product</button>
            </form>
          ) : (
            <h3 className="error">Only admin can add products</h3>
          )}
        </>
      )}

      {/* ================= ORDER GOODS ================= */}
      {mode === "order" && (
        <>
          <h3>Order Goods</h3>

          <div className="grid">
            {products.map((p) => (
              <div className="card" key={p.id}>
                <img src={p.image} alt={p.name} />
                <h4>{p.name}</h4>
                <p>{p.description}</p>
                <p className="price">₹ {p.price}</p>

                {!isAdmin ? (
                  <button onClick={() => orderProduct(p)}>Order</button>
                ) : (
                  <button disabled>Admin cannot order</button>
                )}
              </div>
            ))}
          </div>

          <h3>Ordered Goods (Blockchain)</h3>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Stage</th>
              </tr>
            </thead>
            <tbody>
              {meds.map((m, i) => (
                <tr key={i}>
                  <td>{m.id}</td>
                  <td>{m.name}</td>
                  <td>{stages[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default AddMed;


