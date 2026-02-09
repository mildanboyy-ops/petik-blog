import { useState } from "react";
import Search from "../Search/Search";
import { useEffect } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import { Container, Row, Col } from "reactstrap";
import { CardBody, CardTitle, CardSubtitle, Card, CardText } from "reactstrap";

const Article = () => {
  const [posts, setPosts] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [filteredPost, setFilteredPost] = useState(posts);
  const [postTotal, setPostTotal] = useState(posts.length);

  // useEffect(() => {
  // //sideeffect : contoh untuk pengambilan data
  // console.log("Komponen dupasang atau data dirubah");
  // return () => {
  //   // cleanUp : membersihkan effect
  //   console.log("membersihkan sebelum komponen dilepas");
  // };
  // setFilteredPost(posts);
  // setPostTotal(posts.length);
  // }, [filteredPost]);
  //effect berjalan jika dta pada array berubah ,jika array ksong maka hanya berjalan
  // sekali saat komponen pertmana kali dimuat(mount)

  // ======================================== KONSUMSI API ======================================== //

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postsRespon = await axios.get(
          "https://jsonplaceholder.typicode.com/posts",
        );
        const usersRespon = await axios.get(
          "https://jsonplaceholder.typicode.com/users",
        );

        console.log(postsRespon);

        setFilteredPost(postsRespon.data);
        setPostTotal(postsRespon.data.length);
        setPosts(postsRespon.data);
        setAuthors(usersRespon.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  // ============================================================================================== //

  const onChangeSearch = (searchTerm) => {
    const filteredData = posts.filter((post) => {
      return post.title.toLowerCase().includes(searchTerm.toLowerCase());
    });
    setFilteredPost(filteredData);
    setPostTotal(filteredData.length);
  };

  return (
    <div>
      <Container className="mt-4">
        <Row className="mb-3">
          <Col>
            <Search totalPost={postTotal} onSearchChange={onChangeSearch} />
          </Col>
        </Row>

        <Row>
          {filteredPost.map(( post ) => {
            const author = authors.find((user) => user.id == post.userId);
            return (
              
          // eslint-disable-next-line react/jsx-key
          <Col md="6" lg="4" className="mb-4" key={ post.id }>
            <Card
                  body
                  color="light"
                  outline
                  className="h-100 width-100 shadow-sm"
                  style={{
                  width: '18rem'
                }}
                >
              <img
                alt="Sample"
                src="https://picsum.photos/300/200"
              />
            <CardBody>
              <CardTitle tag="h5">
                <NavLink to={ `/posts/${post.id}`}> {post.title}</NavLink>
              </CardTitle>
            <CardSubtitle
               className="mb-2 text-muted"
               tag="h6"
              >
                Card subtitle
            </CardSubtitle>
            <CardText>
                Author: <b>{author ? author.name : "Unknown"}</b>
            </CardText>
              </CardBody>
            </Card>
          </Col>
              );
            })}
        </Row>

        </Container>
    </div>
  );
};

export default Article;