# Models 3.2

Added subtle offline luminance-derived tangent-space normal maps (not sculpted geometry) to existing skinned assets lacking them. Existing authored maps, geometry, skinning and gameplay remain intact. Default nonmetallic rough material factors are set only when absent and no metallic-roughness map exists. Avoid redundant texture uploads when anisotropy is unchanged.

- m_auctioneer_detail_0.png
- m_cinder_detail_0.png
- m_fv_br_detail_0.png
- m_fv_tico_detail_0.png
- m_oxygen_detail_0.png
- m_soldier_detail_0.png
- m_tollking_detail_0.png

Runtime visual and GPU performance testing pending. Engine migration remains staged; r128 default.
