export function render(reactElement, rootElement) {

    function CreateDomElement(reactElement) {

        const { type, props } = reactElement

        const DomElement = document.createElement(type)

        Object.keys(props).forEach((key) => {
            if (key !== "children") {
                DomElement[key] = props[key]
            }
        })

        const children = Array.isArray(props.children)
            ? props.children
            : [props.children]

        children.forEach((child) => {
            if (typeof child === "string") {
                const TextNode = document.createTextNode(child)
                DomElement.append(TextNode)
            } else {
                DomElement.append(CreateDomElement(child))
            }
        })

        return DomElement
    }

    const dom = CreateDomElement(reactElement)
    rootElement.append(dom)
}
