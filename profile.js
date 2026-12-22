// El perfil invitado conserva las claves históricas. Cada cuenta tiene su espacio propio.
(function(g){
 let uid=null;
 try{uid=localStorage.getItem("vv-account-uid");}catch{}
 g.vvProfileUid=uid;
 g.vvKey=key=>uid?"vv-profile:"+uid+":"+key:key;
})(globalThis);
