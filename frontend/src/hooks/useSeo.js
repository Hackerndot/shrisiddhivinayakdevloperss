import { useEffect } from "react"

const useSEO = ({
  title,
  description,
  keywords = "",
  image,
  url,
  type = "website",
  author = "Shri Siddhivinayak Developers",
  noIndex = false,
  structuredData = null,
  headerScripts = "",
  bodyScripts = "",
}) => {
  useEffect(() => {
    if (!title || !description) return

    document.title = title

    const setMetaTag = (selector, attr, content) => {
      let element = document.querySelector(selector)

      if (!element) {
        element = document.createElement("meta")
        element.setAttribute(attr, selector.includes("property") ? selector.match(/'(.*?)'/)[1] : selector.match(/'(.*?)'/)[1])
        document.head.appendChild(element)
      }

      element.setAttribute("content", content)
    }

    const setNameMeta = (name, content) => {
      let element = document.querySelector(`meta[name='${name}']`)
      if (!element) {
        element = document.createElement("meta")
        element.setAttribute("name", name)
        document.head.appendChild(element)
      }
      element.setAttribute("content", content)
    }

    const setPropertyMeta = (property, content) => {
      let element = document.querySelector(`meta[property='${property}']`)
      if (!element) {
        element = document.createElement("meta")
        element.setAttribute("property", property)
        document.head.appendChild(element)
      }
      element.setAttribute("content", content)
    }

    // Basic SEO
    setNameMeta("description", description)
    if (keywords) setNameMeta("keywords", keywords)
    setNameMeta("author", author)
    setNameMeta("robots", noIndex ? "noindex, nofollow" : "index, follow")

    // Canonical
    if (url) {
      let link = document.querySelector("link[rel='canonical']")
      if (!link) {
        link = document.createElement("link")
        link.setAttribute("rel", "canonical")
        document.head.appendChild(link)
      }
      link.setAttribute("href", url)
    }

    // Open Graph
    setPropertyMeta("og:title", title)
    setPropertyMeta("og:description", description)
    if (image) setPropertyMeta("og:image", image)
    if (url) setPropertyMeta("og:url", url)
    setPropertyMeta("og:type", type)
    setPropertyMeta("og:site_name", "Shri Siddhivinayak Developers")

    // Twitter
    setNameMeta("twitter:card", "summary_large_image")
    setNameMeta("twitter:title", title)
    setNameMeta("twitter:description", description)
    if (image) setNameMeta("twitter:image", image)

    // Structured Data (Schema.org JSON-LD)
    if (structuredData) {
      let script = document.querySelector("#structured-data")
      if (!script) {
        script = document.createElement("script")
        script.type = "application/ld+json"
        script.id = "structured-data"
        document.head.appendChild(script)
      }
      script.innerHTML = JSON.stringify(structuredData)
    }

    // Header Scripts (tracking codes, analytics, etc.)
    if (headerScripts) {
      let headerScript = document.querySelector("#seo-header-scripts")
      if (!headerScript) {
        headerScript = document.createElement("div")
        headerScript.id = "seo-header-scripts"
        document.head.appendChild(headerScript)
      }
      headerScript.innerHTML = headerScripts
      // Execute any script tags
      const scripts = headerScript.querySelectorAll("script")
      scripts.forEach(oldScript => {
        const newScript = document.createElement("script")
        Array.from(oldScript.attributes).forEach(attr => {
          newScript.setAttribute(attr.name, attr.value)
        })
        newScript.textContent = oldScript.textContent
        oldScript.parentNode.replaceChild(newScript, oldScript)
      })
    }

    // Body Scripts (tracking codes at end of body)
    if (bodyScripts) {
      let bodyScript = document.querySelector("#seo-body-scripts")
      if (!bodyScript) {
        bodyScript = document.createElement("div")
        bodyScript.id = "seo-body-scripts"
        document.body.appendChild(bodyScript)
      }
      bodyScript.innerHTML = bodyScripts
      // Execute any script tags
      const scripts = bodyScript.querySelectorAll("script")
      scripts.forEach(oldScript => {
        const newScript = document.createElement("script")
        Array.from(oldScript.attributes).forEach(attr => {
          newScript.setAttribute(attr.name, attr.value)
        })
        newScript.textContent = oldScript.textContent
        oldScript.parentNode.replaceChild(newScript, oldScript)
      })
    }

    // Cleanup on unmount
    return () => {
      const headerScript = document.querySelector("#seo-header-scripts")
      const bodyScript = document.querySelector("#seo-body-scripts")
      if (headerScript) headerScript.remove()
      if (bodyScript) bodyScript.remove()
    }

  }, [title, description, keywords, image, url, type, author, noIndex, structuredData, headerScripts, bodyScripts])
}

export default useSEO
