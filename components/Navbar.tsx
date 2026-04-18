import { DoorOpen } from "lucide-react"
import Button from "./ui/Button" 
import { useOutletContext } from "react-router"

function Navbar() {
    const {isSignedIn, userName,  signIn, signOut } = useOutletContext<AuthContext>()

    const handleAuthClick = async () => {
        if(isSignedIn){
            try{
                await signOut();
            } catch (e){
                console.error("Error signing out:", e);
            }

            return;
        }

        try{

            await signIn();

        } catch (e) {
            console.error("Error signing in:", e);
        }

    }
  return (
    <div className="navbar">
        <nav className="inner">
            <div className="left">
                <div className="brand">
                    <DoorOpen  className="logo" />
                    <span className="name">StructIQ</span>
                </div>
                <ul className="links">
                    <a href="#">Product</a>
                    <a href="#">Pricing</a>
                    <a href="#">Community</a>
                    <a href="#">Enterprise</a>
                </ul>

            </div>

            <div className="actions">
                {isSignedIn ? (
                    <>
                        <span className="greetings">
                            {userName ? `Hi, ${userName}` : "Welcome back!"}
                        </span>
                        
                        <Button size="sm" onClick={handleAuthClick} className = "btn">
                            Logout
                        </Button>
                    </>

                ) : (   
                    <>
                        <Button onClick={handleAuthClick} size = "sm" variant="ghost">
                            Login
                        </Button>

                        <a href="#" className="cta">
                            Get Started
                        </a>
                    </>
                )}


            </div>
        </nav>
    </div>
  )
}

export default Navbar