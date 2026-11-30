import type { PostResponseModel } from "../../modules/posts/types";

type post = {
    t: "image" | "video" | "audio" | "text";
    postData: PostResponseModel;
}

function PostPannel({t = "text", postData}: post){
    
    if(t === "text"){
        return (
            <div>
                <h2>{postData?.postName}</h2>
            </div>
        )
    }
}


export default PostPannel;
