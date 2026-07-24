

import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
} from "react-bootstrap";

import {
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  ShieldCheck,
  Truck,
  Headphones,
} from "lucide-react";

import pharmacyImage from "../image/pharmacy.jpg";


const initialCart = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    description: "Pain reliever and fever reducer",
    price: 12,
    quantity: 1,
    image: "/products/p1.png",
  },

  {
    id: 2,
    name: "Ibuprofen 400mg",
    description: "Pain reliever and anti-inflammatory",
    price: 15,
    quantity: 2,
    image: "/products/p2.png",
  },

  {
    id: 3,
    name: "Vitamin C 1000mg",
    description: "Supports immune system health",
    price: 8,
    quantity: 1,
    image: "/products/p3.png",
  },
];


function Cart() {

  const [cartItems,setCartItems] = useState(initialCart);


  const increaseQuantity = (id)=>{

    setCartItems(
      cartItems.map(item =>
        item.id === id
        ?
        {...item, quantity:item.quantity + 1}
        :
        item
      )
    );

    // Backend later:
    // PUT /api/cart/update
  }



  const decreaseQuantity = (id)=>{

    setCartItems(
      cartItems.map(item =>
        item.id === id && item.quantity > 1
        ?
        {...item, quantity:item.quantity - 1}
        :
        item
      )
    );

  }



  const removeItem=(id)=>{

    setCartItems(
      cartItems.filter(item=>item.id !== id)
    );

    // Backend later:
    // DELETE /api/cart/remove/:id
  }



  const total =
    cartItems.reduce(
      (sum,item)=>
      sum + item.price * item.quantity
      ,0
    );


  return (

    <>

    {/* Banner */}

    <section
      style={{
        backgroundImage:
        `linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4)),url(${pharmacyImage})`,
        backgroundSize:"cover",
        backgroundPosition:"center",
        height:"300px",
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        color:"white"
      }}
    >

      <div className="text-center">

        <ShoppingCart size={50}/>

        <h1 className="fw-bold">
          Shopping Cart
        </h1>

        <p>
          Review your selected products
        </p>

      </div>

    </section>



    <Container className="py-5">


      <Row className="g-4">


        {/* Products */}

        <Col lg={8}>


        <Card className="border-0 shadow rounded-4">

        <Card.Body>


        {
          cartItems.map(item=>(

          <div
          key={item.id}
          className="d-flex align-items-center border-bottom py-4"
          >

            <img
            src={item.image}
            alt={item.name}
            width="100"
            height="100"
            style={{
              objectFit:"contain"
            }}
            />


            <div className="flex-grow-1 ms-3">

              <h5 className="fw-bold">
                {item.name}
              </h5>

              <p className="text-muted">
                {item.description}
              </p>


              <span className="text-primary fw-bold">
                ${item.price}
              </span>

            </div>



            <div className="d-flex align-items-center gap-2">


            <Button
            variant="light"
            onClick={()=>decreaseQuantity(item.id)}
            >
              <Minus size={18}/>
            </Button>


            <span>
              {item.quantity}
            </span>


            <Button
            variant="light"
            onClick={()=>increaseQuantity(item.id)}
            >
              <Plus size={18}/>
            </Button>


            </div>



            <Button
            variant="light"
            className="ms-3 text-danger"
            onClick={()=>removeItem(item.id)}
            >

              <Trash2/>

            </Button>


          </div>

          ))
        }



        </Card.Body>

        </Card>


        </Col>





        {/* Summary */}


        <Col lg={4}>


        <Card className="border-0 shadow rounded-4">


        <Card.Body>


        <h3 className="fw-bold mb-4">
          Order Summary
        </h3>


        <div className="d-flex justify-content-between">
          <span>Items</span>
          <span>${total}</span>
        </div>


        <div className="d-flex justify-content-between mt-3">
          <span>Shipping</span>
          <span>$5</span>
        </div>



        <hr/>


        <div className="d-flex justify-content-between">

          <h5>Total</h5>

          <h5 className="text-primary">
            ${total+5}
          </h5>

        </div>



        <Button
        className="w-100 mt-4 rounded-pill"
        size="lg"
        >

          Proceed To Checkout

        </Button>


        </Card.Body>


        </Card>


        </Col>


      </Row>



      {/* Features */}

      <Row className="mt-5 g-4">

        <Col md={4}>
          <Card className="border-0 shadow-sm text-center p-4">
            <ShieldCheck className="text-primary"/>
            <h5>Secure Payment</h5>
          </Card>
        </Col>


        <Col md={4}>
          <Card className="border-0 shadow-sm text-center p-4">
            <Truck className="text-primary"/>
            <h5>Fast Delivery</h5>
          </Card>
        </Col>


        <Col md={4}>
          <Card className="border-0 shadow-sm text-center p-4">
            <Headphones className="text-primary"/>
            <h5>24/7 Support</h5>
          </Card>
        </Col>


      </Row>


    </Container>


    </>

  );
}


export default Cart;