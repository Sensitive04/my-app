import Image from "next/image";
import styles from "./page.module.css";
import Container from "../../components/Container";
import Banner from "../../components/Banner";
export default function Home() {
  return (
      <Container className="py-10">
        <Banner />
      </Container>
  );
}
