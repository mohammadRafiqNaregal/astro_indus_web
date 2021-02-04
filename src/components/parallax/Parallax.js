// import React from 'react';
// import './Parallax.css';
// import gole from '../../images/gole.png';
// import ppmage from '../../images/pp-img.png';

// class Parallax extends React.Component {
// 	constructor(props) {
// 		super(props);
// 		this.myRef = React.createRef();
// 		this.scroll_layer_1 = React.createRef();
// 		this.state = { 'accordion': [true, false, false] };
// 		this.translateDelta = 0;
// 	}

// 	scrollHandler = (e) => {
// 		if(this.translateDelta > -550 && this.translateDelta > -150) {
// 			e.preventDefault();
// 		}
// 		this.translateDelta = this.translateDelta - e.deltaY;
// 		if(this.translateDelta > -150) {
// 			this.setState({ 'accordion': [true, false, false] });
// 		}
// 		if(this.translateDelta < -150) {
// 			this.setState({ 'accordion': [false, true, false] });
// 		}
// 		if(this.translateDelta < -150 && this.translateDelta > -450) {
// 			this.setState({ 'accordion': [false, true, false] });
// 		}
// 		if(this.translateDelta < -450 && this.translateDelta < -150) {
// 			this.setState({ 'accordion': [false, false, true] });
// 		}
// 		this.scroll_layer_1.current.style.transform = `translateY(${this.translateDelta}px)`;
// 	}

// 	handleIntersection = (entries, observer) => {
// 		entries.forEach(entry => {
// 			if(entry.isIntersecting) {
// 				this.myRef.current.addEventListener('wheel', this.scrollHandler, { passive: false });
// 			} else if(entry.intersectionRatio <= 0.7 && !entry.isIntersecting) {
// 				this.myRef.current.removeEventListener('wheel', this.scrollHandler, { passive: false });
// 			}
// 		});
// 	}

// 	componentDidMount() {
// 		let options = {
// 			threshold: [1.0, 0.7]
// 		}
// 		let observer = new IntersectionObserver(this.handleIntersection, options);
// 		let target = this.myRef.current;

// 		observer.observe(target);

// 	}

// 	render() {
// 		let classes = this.state.accordion.map((i) => {
// 			return i ? 'subtext expanded' : 'subtext collapsed';
// 		})
// 		return (
// 			<div className="parallax-container" ref={this.myRef}>
// 				<div className="left">
// 					<b>Simple, fast & secure</b>
// 					<div className="section-collapsable">
// 						<div className="heading">One app for all things money</div>
// 						<div className={classes[0]}>Pay your utility and credit card bills, recharge, send money, buy gold, invest and shop at your favourite store.
// 						  Just link your bank account on the PhonePe app and make instant, secure payments.
//             			</div>
// 					</div>
// 					<div className="section-collapsable">
// 						<div className="heading">One app for all things money</div>
// 						<div className={classes[1]}>Pay your utility and credit card bills, recharge, send money, buy gold, invest and shop at your favourite store.
// 						  Just link your bank account on the PhonePe app and make instant, secure payments.
//             			</div>
// 					</div>
// 					<div className="section-collapsable">
// 						<div className="heading">One app for all things money</div>
// 						<div className={classes[2]}>Pay your utility and credit card bills, recharge, send money, buy gold, invest and shop at your favourite store.
// 						  Just link your bank account on the PhonePe app and make instant, secure payments.
//             			</div>
// 					</div>
// 				</div>
// 				<div className="left">
// 					<div>
// 						<div className="fixed-container">
// 							<img src={ppmage} width={450} height={500} className='fixed' />
// 						</div>
// 					</div>
// 					<div className="fixed-container" ref={this.scroll_layer_1}>
// 						<img src={gole} width={450} height={450} />
// 					</div>
// 				</div>

// 			</div>
// 		);
// 	}
// }

// export default Parallax;
