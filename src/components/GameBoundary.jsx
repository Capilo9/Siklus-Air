import React,{Component} from 'react';
export default class GameBoundary extends Component {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){
    if(this.state.failed)return <main id="main" className="map-page"><h1>Papan belum dapat dimuat</h1><p role="alert">Versi aplikasi mungkin baru diperbarui atau koneksi terputus. Muat ulang untuk mencoba lagi; progres yang tersimpan tetap tersedia.</p><div className="action-row"><button className="primary" onClick={()=>window.location.reload()}>Muat ulang aplikasi</button><button className="secondary" onClick={this.props.onClose}>Kembali ke Peta Belajar</button></div></main>;
    return this.props.children;
  }
}
