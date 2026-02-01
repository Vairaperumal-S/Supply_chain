// import React from "react";
// import { useHistory } from "react-router-dom";

// function Home() {
//   const history = useHistory();
//   const redirect_to_roles = () => {
//     history.push("/roles");
//   };
//   const redirect_to_addmed = () => {
//     history.push("/addmed");
//   };
//   const redirect_to_supply = () => {
//     history.push("/supply");
//   };
//   const redirect_to_track = () => {
//     history.push("/track");
//   };
//   return (
//     <div>
//       <h3>Supply Chain Flow :- </h3>
//       <br />
//       <h6>
//         (Note: Here <u>Owner</u> is the person who deployed the smart contract
//         on the blockchain)
//       </h6>
//       <h5>
//         Step 1: Owner Should Register Raw material suppliers ,Manufacturers,
//         Distributors and Retailers
//       </h5>
//       <h6>(Note: This is a one time step. Skip to step 2 if already done)</h6>
//       <button
//         onClick={redirect_to_roles}
//         className="btn btn-outline-primary btn-sm"
//       >
//         Register
//       </button>
//       <br />
//       <h5>Step 2: Owner should order goods</h5>
//       <button
//         onClick={redirect_to_addmed}
//         className="btn btn-outline-primary btn-sm"
//       >
//         Order Goods
//       </button>
//       <br />
//       <h5>Step 3: Control Supply Chain</h5>
//       <button
//         onClick={redirect_to_supply}
//         className="btn btn-outline-primary btn-sm"
//       >
//         Control Supply Chain
//       </button>
//       <br />
//       <hr />
//       <br />
//       <h5>
//         <b>Track</b> the goods:
//       </h5>
//       <button
//         onClick={redirect_to_track}
//         className="btn btn-outline-primary btn-sm"
//       >
//         Track Goods
//       </button>
//     </div>
//   );
// }

// export default Home;

























// import React from "react";
// import { useHistory } from "react-router-dom";

// function Home() {
//   const history = useHistory();

//   return (
//     <div style={{ padding: "20px" }}>
//       <h3>Supply Chain Flow :-</h3>

//       <p>
//         <b>Step 1:</b> Owner should register Raw material suppliers,
//         Manufacturers, Distributors and Retailers
//       </p>
//       <button onClick={() => history.push("/assignroles")}>
//         Register
//       </button>

//       <br /><br />

//       <p>
//         <b>Step 2:</b> Owner should add products
//       </p>
//       <button onClick={() => history.push("/addmed?mode=add")}>
//         Add Product
//       </button>

//       <br /><br />

//       <p>
//         <b>Step 3:</b> Customers should order goods
//       </p>
//       <button onClick={() => history.push("/addmed?mode=order")}>
//         Order Goods
//       </button>

//       <br /><br />

//       <p>
//         <b>Step 4:</b> Control Supply Chain
//       </p>
//       <button onClick={() => history.push("/supply")}>
//         Control Supply Chain
//       </button>

//       <br /><br />

//       <p>
//         <b>Track the goods:</b>
//       </p>
//       <button onClick={() => history.push("/track")}>
//         Track Goods
//       </button>
//     </div>
//   );
// }

// export default Home;








// import React from "react";
// import { useHistory } from "react-router-dom";

// function Home() {
//   const history = useHistory();

//   return (
//     <div style={{ padding: "20px" }}>
//       <h3>Supply Chain Flow :-</h3>

//       <p>
//         <b>Step 1:</b> Owner should register Raw material suppliers,
//         Manufacturers, Distributors and Retailers
//       </p>
//       <button
//         className="btn btn-outline-primary btn-sm"
//         onClick={() => history.push("/roles")}
//       >
//         Register
//       </button>

//       <br /><br />

//       <p>
//         <b>Step 2:</b> Owner should add products
//       </p>
//       <button
//         className="btn btn-outline-primary btn-sm"
//         onClick={() => history.push("/addmed?mode=add")}
//       >
//         Add Product
//       </button>

//       <br /><br />

//       <p>
//         <b>Step 3:</b> Customers should order goods
//       </p>
//       <button
//         className="btn btn-outline-primary btn-sm"
//         onClick={() => history.push("/addmed?mode=order")}
//       >
//         Order Goods
//       </button>

//       <br /><br />

//       <p>
//         <b>Step 4:</b> Control Supply Chain
//       </p>
//       <button
//         className="btn btn-outline-primary btn-sm"
//         onClick={() => history.push("/supply")}
//       >
//         Control Supply Chain
//       </button>

//       <br /><br />
//       <hr />

//       <p><b>Track the goods:</b></p>
//       <button
//         className="btn btn-outline-primary btn-sm"
//         onClick={() => history.push("/track")}
//       >
//         Track Goods
//       </button>
//     </div>
//   );
// }

// export default Home;






import React from "react";
import { useHistory } from "react-router-dom";

function Home() {
  const history = useHistory();

  return (
    <div className="home-container">
      <h2>Supply Chain Flow</h2>

      <div className="step">
        <p><b> Register Supply Roles </b></p>
        <button onClick={() => history.push("/roles")}>
          Register
        </button>
      </div>

      <div className="step">
        <p> <b>Admin adds products </b></p>
        <button onClick={() => history.push("/addmed?mode=add")}>
          Add Product
        </button>
      </div>

      <div className="step">
        <p> <b>Customers order goods</b></p>
        <button onClick={() => history.push("/addmed?mode=order")}>
          Order Goods
        </button>
      </div>

      <div className="step">
        <p> <b>Control supply chain</b></p>
        <button onClick={() => history.push("/supply")}>
          Control Supply Chain
        </button>
      </div>

      <div className="step">
        <p><b>Track Goods</b></p>
        <button onClick={() => history.push("/track")}>
          Track Goods
        </button>
      </div>
    </div>
  );
}

export default Home;
