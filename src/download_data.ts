//https://gist.github.com/Lehoczky/241f046b05c54af65918676888fc783f
export function download_data(file_name:string,data:string | Blob |ArrayBuffer,mime_type='text/plain')
{
    //Convert data to blob if it is not a blob, otherwise just use the blob.
    const blob= data instanceof Blob ? data : new Blob([data],{type:mime_type})

    const url=URL.createObjectURL(blob);

    const link=document.createElement("a");
    link.href=url;
    link.download=file_name;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clean up memory
    URL.revokeObjectURL(url);
}