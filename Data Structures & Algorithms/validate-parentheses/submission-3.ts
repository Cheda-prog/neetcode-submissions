class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {

        let map = Array<string>();
        let temp : string | undefined = ""; 

        for(let i =0; i < s.length; i++)
        {
            if( s[i] === "[" || s[i] === "{"  || s[i] === "(")
            {
                map.push(s[i]);
            }else {
                temp = map.pop();
                if(temp === undefined)
                {
                    return false;
                }

                if(temp === "["){
                    if(s[i] != "]")
                    {
                        return false;
                    }
                }else if(temp === "{"){
                    if(s[i] != "}")
                    {
                        return false;
                    }
                }else if(temp === "("){
                    if(s[i] != ")")
                    {
                        return false;
                    }
                }
            }
        }

        if(map.length != 0)
        {
            return false;
        }
        return true;
    }
}


