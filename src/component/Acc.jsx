import React, { useState, useEffect } from "react";

const Acc = ({ order, isorder }) => {
  const [userInfo, setUserInfo] = useState({ name: "", email: "" });

  useEffect(() => {
    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    if (allUsers.length > 0) {
      setUserInfo({
        name: allUsers[0].username,
        email: allUsers[0].email,
      });
    }
  }, []);

  return (
    <div className="mx-auto pt-5 pb-4" style={{ width: "71%" }}>
      <div className="row row-cols-1 row-cols-lg-2 row-cols-md-2 w-75 mt-5 pt-5 mx-auto">
        <div className="col pt-1">
          <h3 className="d-inline">My Account</h3>
          <p style={{ height: "2px", width: "42%" }} className="n5"></p>
          <span>Name: {userInfo.name}</span>
          <p>Email: {userInfo.email}</p>
        </div>
        <div className="col">
          <div className="n5 text-light w-25 text-center ms-auto rounded-4">
            <span className="d-block pt-4">Alexandria</span>
            <span>
              35.05 <sup>°C</sup>
            </span>
            <i className="bi bi-cloud-sun-fill fs-2 d-block"></i>
            <p className="pb-4">sunny</p>
          </div>
        </div>
      </div>

      <div>
        <h3>Your Orders</h3>
        <p>This table contains all your orders:</p>

        {isorder && order && order.length > 0 ? (
          order
            .filter((ord) => ord.items && ord.items.length > 0)
            .map((ord) => {
              const sumpric = ord.items.reduce(
                (acc, cur) => acc + (cur.price || 0) * (cur.qty || 0),
                0,
              );

              return (
                <table
                  key={ord.id}
                  className="border border-2 border-black table table-striped table-hover table-lg align-middle mb-5 "
                >
                  <thead>
                    <tr className="table-dark text-center fs-5">
                      <td>ID</td>
                      <td>Image</td>
                      <td>Product</td>
                      <td>Quantity</td>
                      <td>Price</td>
                    </tr>
                  </thead>
                  <tbody>
                    {ord.items.map((e) => (
                      <tr key={e.id} className="text-center fs-5">
                        <td>{e.id}</td>
                        <td>
                          <img
                            src={e.url}
                            alt={e.name}
                            height="100"
                            width="100"
                          />
                        </td>
                        <td>{e.name}</td>
                        <td>{e.qty}</td>
                        <td>{e.price} JD</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="text-center">
                      <td> </td> <td> </td> <td> </td>
                      <td> </td>
                      <td className="fw-bold">Total: {sumpric} JD</td>
                    </tr>
                  </tfoot>
                </table>
              );
            })
        ) : (
          <div className="card p-5 shadow-lg">
            <div className="card-body p-5">
              <h1 className="text-center">You have no orders yet!</h1>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(Acc);
