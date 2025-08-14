import axios from "axios";
import { useState } from "react";
import { Button, Card, CardBody, CardHeader, Container, Table } from "react-bootstrap"

const Api1 = () => {
    const [products, setProducts] = useState([]);

    const API_URL = "https://fakestoreapi.com/products";

    // async function handleShow() {
    //     const response = await fetch(API_URL)
    //         .then((res) => {
    //             return res;
    //         }).catch((error) => {
    //             console.log(error);
    //         })
    //     setProducts(await response.json());
    // }


   async function handleShow(){
        try{
       const response= await fetch(API_URL);
        const data=await response.json();
        setProducts(data);
        }
        catch(error){
            console.log("Fetch error",)
        }
    } 
    

    const newPdt = {
        title: "Apple iPhone 16 Pro/Pro Max",
        image: "https://www.apple.com/newsroom/images/2024/09/apple-debuts-iphone-16-pro-and-iphone-16-pro-max/article/Apple-iPhone-16-Pro-hero-240909_inline.jpg.large.jpg",
        price: "134990",
        category: "electronics",
        description: "The iPhone is a line of smartphones developed and marketed by Apple that run iOS, the company's own mobile operating system. The first-generation iPhone was announced by then–Apple CEO and co-founder Steve Jobs on January 9, 2007, at Macworld 2007, and launched later that year. Since then, Apple has annually released new iPhone models and iOS versions; the most recent models being the iPhone 16 and 16 Plus, alongside the higher-end iPhone 16 Pro and 16 Pro Max, and the lower-end iPhone 16e (which replaces the iPhone SE). As of January 1, 2024, more than 2.3 billion iPhones have been sold, making Apple the largest vendor of mobile phones in 2023.",
        rating: {
            rate: 4.3,
            count: 234
        }
    };

    async function handleAddProduct() {
        try {
            const response = await axios.post(API_URL, newPdt);
         
            console.log(response);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="container-fluid">
            <Card>
                <CardHeader className="d-flex align-items-center justify-content-between">
                    <Button className="btn-info bi-arrow-clockwise" onClick={handleShow}></Button>
                    <h1>View Details Here</h1>
                    <Button className="bi-plus" onClick={handleAddProduct}></Button>
                </CardHeader>
                <CardBody>
                    <Table responsive striped hover bordered>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Rating.Rate</th>
                                <th>Rating.Count</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((pdt, key) => {
                                return <tr key={key}>
                                    <td>{key + 1}</td>
                                    <td><img src={pdt.image} width="200px" alt="" /></td>
                                    <td>{pdt.title}</td>
                                    <td>{pdt.description}</td>
                                    <td>{pdt.category}</td>
                                    <td>{pdt.price}</td>
                                    <td>{pdt.rating.rate}</td>
                                    <td>{pdt.rating.count}</td>
                                </tr>
                            })}
                        </tbody>
                    </Table>
                </CardBody>
            </Card>
        </div>
    )
}

export default Api1