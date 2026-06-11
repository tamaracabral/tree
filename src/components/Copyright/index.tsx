interface Props {
    year: number;
}

export default function Copyright({year}: Props) {
    return <p className="small"> © {year}</p>
}