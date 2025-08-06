// https://655f2b37879575426b44b8f7.mockapi.io/productss


const data = {
    title: "laptop",
    price: 8000,
    description: "laptop",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6c077b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8bGFwdG9wfGVufDB8fDB8fA%3D&auto=format&fit=crop&w=500&q=60"
}

//! =========================FETCH====================

//! fetch ==> POST 
// async function postData() {
//     try {
//         const res = await fetch("https://655f2b37879575426b44b8f7.mockapi.io/productss", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(data)
//         })
//         console.log(res)
//     } catch (error) {
//         console.log(error)
//     }
// };
// postData()


//! fetch ==> GET
// async function getData() {
//     try {
//         const res = await fetch("https://655f2b37879575426b44b8f7.mockapi.io/productss");
//         const data = await res.json();
//         console.log(data);
//     } catch (error) {
//         console.log(error);
//     }
// };

// getData()


//! fetch ==> PUT
// async function updateData(id, data) {
//     try {
//         await fetch(`https://655f2b37879575426b44b8f7.mockapi.io/productss/${id}`, {
//             method: "PUT",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(data)
//         })
//     } catch (error) {
//         console.log(error);
//     }
// }

// updateData(5, data)


//! fetch ==> DELETE
// async function deleteData(id) {
//     try {
//         await fetch(`https://655f2b37879575426b44b8f7.mockapi.io/productss/${id}`, {
//             method: "DELETE",
//         })
//     } catch (error) {
//         console.log(error);
//     }
// }

// deleteData(6)



//! =====================AXIOS====================
//! AXIOS ==> POST
// async function posttt(data) {
//     try {
//         const res = await axios.post("https://655f2b37879575426b44b8f7.mockapi.io/productss", data);
//         console.log(res.data);

//     } catch (error) {
//         console.log(error);
//     }
// }

// posttt(data)


//! AXIOS ==> GET
// async function axiosGet() {
//     try {
//         const res = await axios.get("https://655f2b37879575426b44b8f7.mockapi.io/productss");
//         console.log(res.data);
//     } catch (error) {
//         console.log(error);
//     }
// }

// axiosGet()


//! AXIOS ==> PUT
// async function axiosPut(id, data) {
//     try {
//         await axios.put(`https://655f2b37879575426b44b8f7.mockapi.io/productss/${id}`, data);
//     } catch (error) {
//         console.log(error);
//     }
// }

// axiosPut(2, data);


// //! AXIOS ==> DELETE
// async function axiosDelete(id) {
//     try {
//         await axios.delete(`https://655f2b37879575426b44b8f7.mockapi.io/productss/${id}`);
//     } catch (error) {
//         console.log(error);
//     }
// }
// axiosDelete(2)