import { login } from "../actions"

export default function LoginPage() {
    return(
        <form action = {login}>
            <input name="username" placeholder="Enter username"></input>
            <input name="password" type="password" placeholder="Enter password"/>
            <button type="submit">Login</button>
        </form>
    )
}