import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Col, Container, Row } from "reactstrap";

const News = () => {
    const [ portals, setPortals ] = useState([]);
    const [ news, setNews ] = useState([]);
    const [ activePortal, setActivePortal ] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPortals = async () => {
            try {
                const portalResponse = await axios.get(`https://berita-indo-api-next.vercel.app/api`);

                const portalArray = Object.entries(portalResponse.data.data).map(
                    ([name, value]) => ({
                        name,
                        ...value,
                    }),
                );
                console.log(portalResponse);
                setPortals(portalArray);
            } catch (error) {
                console.log(error);
            }
        };
        fetchPortals();
    }, []);

    const fetchNews = async ( portal ) => {
        try {
            const newResponse = await axios.get(`https://berita-indo-api-next.vercel.app/api/${portal.all}`);
            console.log( newResponse );
            setNews(newResponse.data.data);
            setActivePortal(portal)
        } catch (error) {
            console.log(error);
        }
    }

  return (
    <Container>
      <h3>Portal Berita</h3>
      <div className="mb-4 d-flex flex-wrap gap-2">
        {
            portals.map((portal, index) => (
                <Button
                    key={index}
                    color={activePortal?.name == portal.name ? "primary" : "secondary"}
                    onClick={() => fetchNews(portal)}
                >
                    {portal.name}
                </Button>
            ))
        }
      </div>
      {/* Daftar Berita*/}
      <Row>
        {
            news.map((item, index) => {
                <Col key={index}>
                    {item.title}
                </Col>
            })
        }
      </Row>
    </Container>
  );
};

export default News;