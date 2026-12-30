import logo from '../assets/nala-symbol-small.png';

/* Logo sementara (Nala Edukasi), rasio 1:1 dipertahankan. alt kosong karena nama sekolah selalu tertulis di sebelahnya. */
export default function Logo({ size = 40, className }) {
  return <img className={className} src={logo} width={size} height={size} alt="" />;
}
