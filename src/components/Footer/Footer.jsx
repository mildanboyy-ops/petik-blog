import { Col, Container, Row } from "react-bootstrap"
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <div>
      <footer className='bg-primary text-white py-4 mt-5'>
        <Container>
            <Row className='text-center text-md-start'>
                {/*  KOlom 1: Logo dan dekripsi*/}
                <Col md={4}>
                    <h5>Petik Blog</h5>
                    <p>
                        Pesantren teknologi informasi dan komunikasi (PeTIK) adalah 
                        lembaga pendidikan berbasis IT yang memebentuk generasi siap untuk
                        menghadapi industri digital.
                    </p>
                </Col>
                {/*  KOlom 2: Navigasi*/}
                 <Col md={4}>
                    <h5>Quick Links</h5>
                    <ul>
                        <li>
                            <NavLink to={"/"}
                                className="text-white text-decoration-none"
                            >Home</NavLink>
                        </li>
                        <li>
                            <NavLink to={"/posts"}
                                className="text-white text-decoration-none"
                            >Posts</NavLink>
                        </li>
                        <li>
                            <NavLink to={"/about"}
                                className="text-white text-decoration-none"
                            >About</NavLink>
                        </li>
                    </ul>
                </Col>
                {/*  KOlom 2: Kontak*/}
                 <Col md={4}>
                    <h5>Contact Us</h5>
                    <p className='small'>
                       Jl.Mandor Basar No.54, Rangkapan Jaya, Kec. Pancoran Mas,
                       Depok, Jawa Barat 16434
                    </p>
                    <p className='small'>Phone : (021) 77886691</p>
                    <p className='small'>Email : info@petik.or.id</p>
                </Col>
            </Row>
        </Container>
      </footer>
    </div>
  )
}

export default Footer
