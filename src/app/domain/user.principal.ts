import { Role } from '../enums/role';
import { Gender } from '../enums/gender';


export class UserPrincipal {
    sub: string;
    name: string;
    email: string;
    username: string;
    avatar: string|null;
    gender: Gender;
    roles: Array<Role>;


    constructor(sub: string, name: string, email: string, username: string, avatar: string|null, gender: Gender, roles: Array<Role>) {
        this.sub = sub;
        this.name = name;
        this.email = email;
        this.username = username;
        this.avatar = avatar;
        this.gender = gender;
        this.roles = roles;
    }
}
