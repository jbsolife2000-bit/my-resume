# Files to update
$files = Get-ChildItem -Path "src" -Recurse -Include "*.ts", "*.tsx"

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    
    # Pattern 1: Replace .tsx with .jsx in imports
    $content = $content -replace "from '([^']+)\.tsx'", "from '$1.jsx'"
    $content = $content -replace 'from "([^"]+)\.tsx"', 'from "$1.jsx"'
    
    # Pattern 2: Replace .ts with .js in imports  
    $content = $content -replace "from '([^']+)\.ts'", "from '$1.js'"
    $content = $content -replace 'from "([^"]+)\.ts"', 'from "$1.js"'
    
    # Pattern 3: Add .js to extensionless imports (not for .css, .svg, etc.)
    $content = $content -replace "from '([^']+/([^./']+))'([^.])(?!.*\.(css|scss|sass|less|svg|png|jpg|jpeg|gif|json))", "from '$1.js'`$3"
    $content = $content -replace 'from "([^"]+/([^./"]+))"([^.])(?!.*\.(css|scss|sass|less|svg|png|jpg|jpeg|gif|json))', 'from "$1.js"$3'
    
    Set-Content $file.FullName $content -Encoding UTF8
    Write-Host "Updated: $($file.FullName)"
}
