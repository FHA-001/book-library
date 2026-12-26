import {login} from "../../actions";
import {Send} from "../../ui";
export default async function Login({searchParams}:{searchParams:Promise<Record<string,string>>}){const {error}=await searchParams;return <><h1>Admin</h1>{error&&<p role="alert">{error}</p>}<form action={login}><label>Password<input type="password" name="password" required autoComplete="current-password"/></label><Send>Log in</Send></form></>}
