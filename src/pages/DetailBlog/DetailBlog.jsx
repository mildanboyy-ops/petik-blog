import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, CardBody, CardText, CardTitle, ListGroup, ListGroupItem } from "reactstrap";

const DetailBlog = () => {
  const [post, setPost] = useState("");
  const [comment, setComment] = useState([])
  const {id} = useParams();
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const postResponse = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
        const commentResponse = await axios.get("https://jsonplaceholder.typicode.com/comments")
        
        
        setComment(commentResponse.data)
        setPost(postResponse.data)
        
      } catch (error) {
        console.log(error.message);
        
      }
    }
      fetchData()
  }, [id])



  return (
    <div>
    <Container className="mt-4 mb-5">
      <Row className="justify-content-center">
        <Col md="8">
          <Card className="mb-4shadow-sm">
              <CardBody>
                <CardTitle tag="h3">{ post.title }</CardTitle>
                <CardText>{ post.body }</CardText>
              </CardBody>
          </Card>
        </Col>
      </Row>
    
      <h4>komentar</h4>
      <ListGroup>
      {
        comment.filter(( c ) => c.postId === Number( id ))
        .map(( comment ) => (
          <ListGroupItem key={ comment.id } className="mb-2">

            <b>{ comment.name }</b>
            <p className="text-muted small">{ comment.email }</p>
            <p>{ comment.body }</p>
          </ListGroupItem>
        ))
      }
      </ListGroup>
      </Container>
    </div>
  );
};

export default DetailBlog;