import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';


// ============================================================
// PHASE 1 - DATA STRUCTURES USED IN THIS PAGE
// ============================================================
//
// This page demonstrates:
//
// 1. Node
// 2. Linked List
// 3. Insert operation
// 4. Delete operation
// 5. Traverse operation
// 6. Stack using Linked List
// 7. Queue using Linked List
// 8. Stack for expression evaluation
//

// ============================================================



// ============================================================
// NODE
// ============================================================
//
// A Node is the basic building block of a Linked List.
//
// Every Node contains:
//
// data -> actual data stored inside the node
// next -> reference to the next node
//
// Example:
//
// [Order 1] -> [Order 2] -> [Order 3] -> null
//    ^
//   head
//
// ============================================================

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}



// ============================================================
// LINKED LIST
// ============================================================
//
// A Linked List is a collection of Nodes connected together.
//
// The Linked List supports:
//
// INSERT
// DELETE
// TRAVERSE
//
// ============================================================

class LinkedList {
  constructor() {
    // Head points to the first node.
    this.head = null;

    // Keeps track of how many nodes exist.
    this.size = 0;
  }


  // ==========================================================
  // INSERT
  // ==========================================================
  //
  // Adds a new node at the END of the Linked List.
  //
  // Example:
  //
  // Before:
  // A -> B -> C
  //
  // insert(D)
  //
  // After:
  // A -> B -> C -> D
  //
  // ==========================================================

  insert(data) {
    const newNode = new Node(data);

    // If the list is empty,
    // the new node becomes the head.
    if (this.head === null) {
      this.head = newNode;
      this.size++;

      return;
    }

    // Start from the first node.
    let current = this.head;

    // Move until the last node.
    while (current.next !== null) {
      current = current.next;
    }

    // Connect the last node to the new node.
    current.next = newNode;

    this.size++;
  }


  // ==========================================================
  // INSERT AT FRONT
  // ==========================================================
  //
  // This operation is mainly used by the Stack.
  //
  // Example:
  //
  // Before:
  // A -> B -> C
  //
  // insertAtFront(X)
  //
  // After:
  // X -> A -> B -> C
  //
  // ==========================================================

  insertAtFront(data) {
    const newNode = new Node(data);

    // New node points to the current head.
    newNode.next = this.head;

    // New node becomes the new head.
    this.head = newNode;

    this.size++;
  }


  // ==========================================================
  // DELETE FIRST
  // ==========================================================
  //
  // Removes the first node from the Linked List.
  //
  // Example:
  //
  // Before:
  // A -> B -> C
  //
  // After:
  // B -> C
  //
  // ==========================================================

  deleteFirst() {
    // Nothing to delete.
    if (this.head === null) {
      return null;
    }

    // Save the data before removing the node.
    const removedData = this.head.data;

    // Move head to the next node.
    this.head = this.head.next;

    this.size--;

    return removedData;
  }


  // ==========================================================
  // DELETE BY ID
  // ==========================================================
  //
  // Searches for an order using its ID
  // and removes that node.
  //
  // This demonstrates the DELETE operation of a Linked List.
  //
  // ==========================================================

  delete(id) {
    // If the list is empty, nothing can be deleted.
    if (this.head === null) {
      return null;
    }

    // Special case:
    // the node to delete is the first node.
    if (this.head.data.id === id) {
      return this.deleteFirst();
    }

    let current = this.head;

    // Search through the list.
    while (current.next !== null) {

      // Check the next node.
      if (current.next.data.id === id) {

        const removedData = current.next.data;

        // Skip the node being deleted.
        //
        // Example:
        //
        // A -> B -> C
        //
        // Delete B:
        //
        // A ------> C
        //
        current.next = current.next.next;

        this.size--;

        return removedData;
      }

      current = current.next;
    }

    // Order was not found.
    return null;
  }


  // ==========================================================
  // TRAVERSE
  // ==========================================================
  //
  // Traversing means visiting every node
  // from the head to the end.
  //
  // Example:
  //
  // A -> B -> C -> null
  //
  // We visit:
  // A
  // B
  // C
  //
  // ==========================================================

  traverse() {
    const result = [];

    let current = this.head;

    while (current !== null) {
      result.push(current.data);

      current = current.next;
    }

    return result;
  }


  // ==========================================================
  // IS EMPTY
  // ==========================================================

  isEmpty() {
    return this.head === null;
  }
}



// ============================================================
// STACK USING LINKED LIST
// ============================================================
//
// Stack follows:
//
// LIFO
// Last In -> First Out
//
// The HEAD of the Linked List acts as the TOP of the Stack.
//
// Operations:
//
// push() -> add to top
// pop()  -> remove from top
// peek() -> see top
//
// Example:
//
// push(A)
//
// A
//
// push(B)
//
// B
// A
//
// push(C)
//
// C
// B
// A
//
// pop() returns C.
//
// ============================================================

class Stack {
  constructor() {

    // IMPORTANT:
    // The Stack does NOT use a normal JavaScript array
    // for its internal storage.
    //
    // It uses our Linked List.
    this.list = new LinkedList();
  }


  // ----------------------------------------------------------
  // PUSH
  // ----------------------------------------------------------
  //
  // Adds an item to the TOP of the Stack.
  // ----------------------------------------------------------

  push(item) {
    this.list.insertAtFront(item);
  }


  // ----------------------------------------------------------
  // POP
  // ----------------------------------------------------------
  //
  // Removes and returns the TOP item.
  // ----------------------------------------------------------

  pop() {
    return this.list.deleteFirst();
  }


  // ----------------------------------------------------------
  // PEEK
  // ----------------------------------------------------------
  //
  // Returns the top item without removing it.
  // ----------------------------------------------------------

  peek() {
    if (this.list.head === null) {
      return null;
    }

    return this.list.head.data;
  }


  // ----------------------------------------------------------
  // IS EMPTY
  // ----------------------------------------------------------

  isEmpty() {
    return this.list.isEmpty();
  }


  // ----------------------------------------------------------
  // TRAVERSE STACK
  // ----------------------------------------------------------
  //
  // Returns the Stack from TOP to BOTTOM.
  // ----------------------------------------------------------

  toArray() {
    return this.list.traverse();
  }
}



// ============================================================
// QUEUE USING LINKED LIST
// ============================================================
//
// Queue follows:
//
// FIFO
// First In -> First Out
//
// The HEAD represents the FRONT of the Queue.
//
// Operations:
//
// enqueue() -> add at rear
// dequeue() -> remove from front
// peek()    -> see front
//
// Example:
//
// enqueue(A)
//w
// A
//
// enqueue(B)
//
// A -> B
//
// enqueue(C)
//
// A -> B -> C
//
// dequeue() returns A.
//
// ============================================================

class Queue {
  constructor() {

    // Queue also uses our Linked List.
    this.list = new LinkedList();
  }


  // ----------------------------------------------------------
  // ENQUEUE
  // ----------------------------------------------------------
  //
  // Adds an item at the end of the Queue.
  // ----------------------------------------------------------

  enqueue(item) {
    this.list.insert(item);
  }


  // ----------------------------------------------------------
  // DEQUEUE
  // ----------------------------------------------------------
  //
  // Removes the first item from the Queue.
  // ----------------------------------------------------------

  dequeue() {
    return this.list.deleteFirst();
  }


  // ----------------------------------------------------------
  // PEEK
  // ----------------------------------------------------------

  peek() {
    if (this.list.head === null) {
      return null;
    }

    return this.list.head.data;
  }


  // ----------------------------------------------------------
  // IS EMPTY
  // ----------------------------------------------------------

  isEmpty() {
    return this.list.isEmpty();
  }


  // ----------------------------------------------------------
  // TRAVERSE QUEUE
  // ----------------------------------------------------------

  toArray() {
    return this.list.traverse();
  }
}



// ============================================================
// INSERTION SORT
// ============================================================
//
// We need the orders in chronological order first:
//
// Oldest -> Newest
//
// Instead of using:
//
// orders.sort()
//
// we implement a basic Insertion Sort.
//
// This makes the sorting logic easier to explain in a viva.
//
// ============================================================

function insertionSortOrders(orders) {

  // Make a copy so the original order collection
  // is not directly changed.
  const result = [...orders];


  // Start from the second element.
  for (let i = 1; i < result.length; i++) {

    // Store the current order.
    const currentOrder = result[i];

    // Look at the previous element.
    let j = i - 1;


    // Move larger dates one position forward.
    while (
      j >= 0 &&
      result[j].createdAt > currentOrder.createdAt
    ) {
      result[j + 1] = result[j];

      j--;
    }


    // Put the current order in its correct position.
    result[j + 1] = currentOrder;
  }


  return result;
}



// ============================================================
// STACK APPLICATION - POSTFIX EXPRESSION
// ============================================================
//
// Stack is also useful for expression evaluation.
//
// Example:
//
// 10 5 + 2 *
//
// Step 1:
// Push 10
//
// Step 2:
// Push 5
//
// Step 3:
// '+' found
// Pop 5
// Pop 10
// 10 + 5 = 15
// Push 15
//
// Step 4:
// Push 2
//
// Step 5:
// '*' found
// Pop 2
// Pop 15
// 15 * 2 = 30
//
// Final answer = 30
//
// We use our own Stack instead of JavaScript's array methods.
//
// ============================================================

function evaluatePostfixExpression(expression) {

  const stack = new Stack();

  // Break expression into individual parts.
  const tokens = expression.trim().split(/\s+/);


  for (const token of tokens) {

    // If the token is a number,
    // push it onto the Stack.
    if (!Number.isNaN(Number(token))) {

      stack.push(Number(token));

      continue;
    }


    // Only these operators are supported.
    if (
      token !== '+' &&
      token !== '-' &&
      token !== '*' &&
      token !== '/'
    ) {
      throw new Error(`Invalid operator: ${token}`);
    }


    // The second value is popped first.
    const right = stack.pop();

    // The first value is popped second.
    const left = stack.pop();


    // Invalid expression.
    if (left === null || right === null) {
      throw new Error('Invalid postfix expression');
    }


    let answer;


    if (token === '+') {
      answer = left + right;
    }

    else if (token === '-') {
      answer = left - right;
    }

    else if (token === '*') {
      answer = left * right;
    }

    else if (token === '/') {

      if (right === 0) {
        throw new Error('Cannot divide by zero');
      }

      answer = left / right;
    }


    // Put the calculated result back into Stack.
    stack.push(answer);
  }


  // The final result should be the only item remaining.
  const answer = stack.pop();


  if (answer === null || !stack.isEmpty()) {
    throw new Error('Invalid postfix expression');
  }


  return answer;
}



// ============================================================
// ORDERS COMPONENT
// ============================================================

function Orders() {

  const navigate = useNavigate();

  // Get login token.
  const token = localStorage.getItem('token');


  // ==========================================================
  // STATES
  // ==========================================================

  const [openOrder, setOpenOrder] = useState(null);

  // latest = Stack
  // oldest = Queue
  const [sortOrder, setSortOrder] = useState('latest');

  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);



  // ==========================================================
  // CHECK LOGIN
  // ==========================================================

  useEffect(() => {

    if (!token) {
      navigate('/login');
    }

  }, [token, navigate]);



  // ==========================================================
  // FETCH ORDERS
  // ==========================================================
  //
  // IMPORTANT:
  //
  // The orders are coming from MongoDB.
  //
  // React -> Axios -> Backend API -> MongoDB
  //
  // The DSA structures are NOT replacing MongoDB.
  //
  // They are only being used after the data has been fetched.
  //
  // ==========================================================

  useEffect(() => {

    if (!token) {
      return;
    }


    const fetchOrders = async () => {

      try {

        const res = await axios.get(
          'http://localhost:5000/api/orders/my-orders',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );


        // Convert MongoDB data into the format
        // used by this page.
        const formattedOrders = res.data.map((order) => ({

          id: order._id.slice(-6).toUpperCase(),

          date: new Date(
            order.createdAt
          ).toLocaleDateString(),

          time: new Date(
            order.createdAt
          ).toLocaleTimeString(),

          // Keep timestamp for sorting.
          createdAt: new Date(
            order.createdAt
          ).getTime(),

          amount: `₹${order.totalAmount}`,

          status: order.status || 'Processing',

          paymentMode: order.paymentMethod,

          items: order.products.map(
            (item) =>
              `${item.name} (${item.quantity})`
          ),

        }));


        setOrders(formattedOrders);

      }

      catch (error) {

        console.error(
          'Failed to fetch orders:',
          error
        );

      }

      finally {

        setLoading(false);

      }
    };


    fetchOrders();

  }, [token]);



  // ==========================================================
  // PHASE 1 - LINKED LIST
  // ==========================================================
  //
  // The orders received from MongoDB are inserted
  // into our own Linked List.
  //
  // This demonstrates the INSERT operation.
  //
  // ==========================================================

  const orderList = new LinkedList();


  orders.forEach((order) => {

    orderList.insert(order);

  });



  // ==========================================================
  // PHASE 1 - TRAVERSE
  // ==========================================================
  //
  // Read all orders from the Linked List.
  //
  // ==========================================================

  const linkedListOrders = orderList.traverse();



  // ==========================================================
  // INSERTION SORT
  // ==========================================================
  //
  // Prepare orders as:
  //
  // Oldest -> Newest
  //
  // This gives the Stack and Queue a known starting order.
  //
  // ==========================================================

  const chronologicalOrders =
    insertionSortOrders(linkedListOrders);



  // ==========================================================
  // PHASE 1 - DELETE
  // ==========================================================
  //
  // LinkedList.delete(id) is implemented above.
  //
  // We do NOT call it here because this page does not currently
  // have a "Delete Order" feature.
  //
  // Calling delete() just to demonstrate it would remove an order
  // from the page without removing it from MongoDB, which would
  // create inconsistent application behavior.
  //
  // The method is therefore available for the Phase 1
  // demonstration without changing the existing application.
  //
  // ==========================================================



  let sortedOrders = [];



  // ==========================================================
  // LATEST FIRST -> STACK
  // ==========================================================
  //
  // Orders are inserted:
  //
  // Oldest
  //    ↓
  // Newest
  //
  // Since Stack is LIFO,
  // the newest order becomes the first result.
  //
  // ==========================================================

  if (sortOrder === 'latest') {

    const orderStack = new Stack();


    chronologicalOrders.forEach((order) => {

      orderStack.push(order);

    });


    // Stack gives:
    //
    // Newest -> Oldest
    //
    sortedOrders = orderStack.toArray();
  }



  // ==========================================================
  // OLDEST FIRST -> QUEUE
  // ==========================================================
  //
  // Orders are inserted:
  //
  // Oldest -> Newest
  //
  // Queue is FIFO,
  // therefore the oldest order comes out first.
  //
  // ==========================================================

  else {

    const orderQueue = new Queue();


    chronologicalOrders.forEach((order) => {

      orderQueue.enqueue(order);

    });


    // Queue gives:
    //
    // Oldest -> Newest
    //
    sortedOrders = orderQueue.toArray();
  }



  // ==========================================================
  // NO TOKEN
  // ==========================================================

  if (!token) {
    return null;
  }



  // ==========================================================
  // LOADING SCREEN
  // ==========================================================

  if (loading) {

    return (
      <>
        <Navbar />

        <div
          style={{
            minHeight: '70vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '24px',
            fontWeight: '700',
            color: '#17174f',
          }}
        >
          Loading Orders...
        </div>

        <Footer />
      </>
    );
  }



  // ==========================================================
  // MAIN PAGE
  // ==========================================================

  return (
    <>
      <Navbar />


      <section
        style={{
          padding: '50px 8%',
          background: '#f8fff8',
          minHeight: '100vh',
        }}
      >


        {/* ====================================================
            PAGE HEADER
        ==================================================== */}

        <div
          style={{
            background:
              'linear-gradient(135deg,#f8fff8,#eaf8ea)',
            borderRadius: '35px',
            padding: '50px',
            textAlign: 'center',
            boxShadow:
              '0 20px 50px rgba(0,0,0,0.12)',
            marginBottom: '40px',
          }}
        >

          <span
            style={{
              color: '#4caf50',
              fontWeight: '700',
              letterSpacing: '2px',
            }}
          >
            ORDER HISTORY
          </span>


          <h1
            style={{
              color: '#17174f',
              fontSize: '56px',
              fontFamily: 'Poppins,sans-serif',
              fontWeight: '800',
            }}
          >
            Your Previous Orders
          </h1>

        </div>



        {/* ====================================================
            SORT BUTTON
        ==================================================== */}

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginBottom: '25px',
          }}
        >

          <button
            onClick={() =>
              setSortOrder(
                sortOrder === 'latest'
                  ? 'oldest'
                  : 'latest'
              )
            }
            style={{
              border: 'none',
              background: '#17174f',
              color: 'white',
              padding: '14px 22px',
              borderRadius: '50px',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow:
                '0 10px 25px rgba(23,23,79,0.15)',
            }}
          >

            Sort to:{' '}

            {sortOrder === 'latest'
              ? 'Latest First (Stack)'
              : 'Oldest First (Queue)'}

          </button>

        </div>



        {/* ====================================================
            NO ORDERS
        ==================================================== */}

        {sortedOrders.length === 0 && (

          <div
            style={{
              background: 'white',
              padding: '60px',
              borderRadius: '30px',
              textAlign: 'center',
              boxShadow:
                '0 15px 35px rgba(0,0,0,0.08)',
              marginBottom: '30px',
            }}
          >

            <h2 style={{ color: '#17174f' }}>
              No Orders Yet
            </h2>

            <p style={{ color: '#666' }}>
              Place your first order to see it here.
            </p>

          </div>
        )}



        {/* ====================================================
            DISPLAY ORDERS
        ==================================================== */}

        {sortedOrders.map((order) => (

          <div
            key={order.id}
            style={{
              background:
                'linear-gradient(135deg,#ffffff,#fcfffc)',
              borderRadius: '32px',
              padding: '32px',
              marginBottom: '30px',
              boxShadow:
                '0 20px 45px rgba(0,0,0,0.08)',
              border: '1px solid #e8f0e8',
              position: 'relative',
              overflow: 'hidden',
            }}
          >


            {/* =================================================
                ORDER HEADER
            ================================================= */}

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '25px',
              }}
            >

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                }}
              >

                <div
                  style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '20px',
                    color: 'white',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: '28px',
                    fontWeight: '800',
                  }}
                >
                  📦
                </div>


                <div>

                  <h2
                    style={{
                      color: '#17174f',
                      margin: '0 0 8px 0',
                    }}
                  >
                    Order #{order.id}
                  </h2>


                  <p
                    style={{
                      color: '#666',
                      margin: 0,
                    }}
                  >
                    {order.date} • {order.time}
                  </p>

                </div>

              </div>



              {/* STATUS + PAYMENT */}

              <div
                style={{
                  display: 'flex',
                  gap: '15px',
                  flexWrap: 'wrap',
                }}
              >

                <div
                  style={{
                    background: '#f4fff4',
                    padding: '12px 18px',
                    borderRadius: '30px',
                  }}
                >

                  <strong
                    style={{
                      color: '#2e7d32',
                    }}
                  >
                    {order.status}
                  </strong>

                </div>


                <div
                  style={{
                    background: '#f5f6ff',
                    padding: '12px 18px',
                    borderRadius: '30px',
                  }}
                >

                  <strong
                    style={{
                      color: '#17174f',
                    }}
                  >
                    {order.paymentMode}
                  </strong>

                </div>

              </div>

            </div>



            {/* =================================================
                ORDER INFORMATION
            ================================================= */}

            <div
              style={{
                marginTop: '25px',
                display: 'grid',
                gridTemplateColumns:
                  'repeat(auto-fit,minmax(180px,1fr))',
                gap: '15px',
              }}
            >


              {/* Amount */}

              <div
                style={{
                  background: 'white',
                  boxShadow:
                    '0 8px 20px rgba(0,0,0,0.05)',
                  padding: '18px',
                  borderRadius: '18px',
                }}
              >

                <p
                  style={{
                    color: '#666',
                    margin: '0 0 8px 0',
                  }}
                >
                  Amount Paid
                </p>


                <h3
                  style={{
                    color: '#4caf50',
                    margin: 0,
                  }}
                >
                  {order.amount}
                </h3>

              </div>



              {/* Items */}

              <div
                style={{
                  background: 'white',
                  boxShadow:
                    '0 8px 20px rgba(0,0,0,0.05)',
                  padding: '18px',
                  borderRadius: '18px',
                }}
              >

                <p
                  style={{
                    color: '#666',
                    margin: '0 0 8px 0',
                  }}
                >
                  Items
                </p>


                <h3
                  style={{
                    color: '#17174f',
                    margin: 0,
                  }}
                >
                  {order.items.length}
                </h3>

              </div>



              {/* Delivery Status */}

              <div
                style={{
                  background: 'white',
                  boxShadow:
                    '0 8px 20px rgba(0,0,0,0.05)',
                  padding: '18px',
                  borderRadius: '18px',
                }}
              >

                <p
                  style={{
                    color: '#666',
                    margin: '0 0 8px 0',
                  }}
                >
                  Delivery Status
                </p>


                <h3
                  style={{
                    color: '#2e7d32',
                    margin: 0,
                  }}
                >
                  {order.status}
                </h3>

              </div>

            </div>



            {/* =================================================
                BUTTONS
            ================================================= */}

            <div
              style={{
                display: 'flex',
                gap: '15px',
                marginTop: '25px',
                flexWrap: 'wrap',
              }}
            >


              {/* View Items */}

              <button
                onClick={() =>
                  setOpenOrder(
                    openOrder === order.id
                      ? null
                      : order.id
                  )
                }
                style={{
                  border: 'none',
                  background: '#17174f',
                  color: 'white',
                  padding: '14px 24px',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  fontWeight: '700',
                }}
              >

                {openOrder === order.id
                  ? 'Hide Items'
                  : 'View Item List'}

              </button>



              {/* Receipt */}

              <button
                style={{
                  border: 'none',
                  background:
                    'linear-gradient(90deg,#4caf50,#2e7d32)',
                  color: 'white',
                  padding: '14px 24px',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  fontWeight: '700',
                }}
              >
                Download Receipt
              </button>

            </div>



            {/* =================================================
                ITEM LIST
            ================================================= */}

            {openOrder === order.id && (

              <div
                style={{
                  marginTop: '25px',
                  background: 'white',
                  boxShadow:
                    'inset 0 0 0 1px #eef5ee',
                  borderRadius: '22px',
                  padding: '22px',
                }}
              >

                <h3
                  style={{
                    color: '#17174f',
                    marginBottom: '15px',
                  }}
                >
                  Ordered Items
                </h3>


                {order.items.map((item, index) => (

                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      justifyContent:
                        'space-between',
                      padding: '14px 0',
                      borderBottom:
                        '1px solid #e5e5e5',
                    }}
                  >

                    <span>
                      {item}
                    </span>


                    <span
                      style={{
                        color: '#4caf50',
                        fontWeight: '700',
                      }}
                    >
                      {order.status}
                    </span>

                  </div>

                ))}

              </div>

            )}

          </div>

        ))}

      </section>


      <Footer />

    </>
  );
}



export default Orders;