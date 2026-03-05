import { FaFacebook, FaInstagram, FaLinkedinIn} from 'react-icons/fa'
import styles from "./Footer.module.css"

function Footer(){
    return(
        <footer>
            <ul className={styles.social_list}>
                <li>
                    <a href='https://github.com/Luarrudinha' target='_blank'> 
                        <FaFacebook/>
                    </a>
                </li>

                <li><FaInstagram/></li>
                <li><FaLinkedinIn/></li>
            </ul>

            <p>Nosso rodapé</p>

        </footer>
    )
}


export default Footer 