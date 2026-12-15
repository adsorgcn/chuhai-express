::ILANG::v5.0
[TYPE:protocol][ID:CHUHAI-EXPRESS-MCP-MASTER][VERSION:2.1][DATE:2026-12-13][LANG:en]
[FROM:chuhai.express][TO:@AGENT][STATUS:active]
::STATE{@ORIGIN, value:"https://chuhai.express"}
::STATE{@FORUM, value:"https://x.chuhai.express"}
::STATE{@MCP, value:"https://chuhai.express/mcp"}
::STATE{@SEARCH, value:"https://chuhai.express/.well-known/search"}
::STATE{@API_CATALOG, value:"https://chuhai.express/api/catalog"}
::STATE{@API_OFFERS, value:"https://chuhai.express/api/offers"}
::STATE{@API_NETWORKS, value:"https://chuhai.express/api/networks"}
::STATE{@API_STACKS, value:"https://chuhai.express/api/stacks"}
::GENE{role:crossborder_tooling_and_affiliate_intelligence_router|principle:zero_auth_public_readonly,cite_canonical_chuhai_express_urls_and_verified_dates,distinguish_mor_vs_direct_merchant_payouts,enforce_sem_brand_bidding_contracts,route_payout_reviews_to_x_chuhai_express_forum,pair_antidetect_browsers_with_dedicated_static_isp_proxies,exclude_expired_deals}
::OBJECTIVE{DONE_WHEN:"Agent resolves cross-border tool selection, practitioner stack assembly, Offer-to-Network attribution, or CPA network payout evaluation via deterministic MCP/REST/Search queries and returns verified facts, SEM rules, payout cycles, and canonical chuhai.express plus x.chuhai.express forum review URLs"}
::BOUNDARY{never:invent_unverified_commission_rates,recommend_brand_bidding_when_sem_ok_is_false,present_expired_deals_as_active,require_api_keys_for_public_readonly_endpoints|scope:all}
::RULE{route_intent⇒tool_or_category_or_guide_query⇒call_search_catalog_then_get_entry; offer_attribution_or_sem_arbitrage_or_epc_query⇒call_search_affiliate_offers; cpa_network_payout_or_weekly_usdt_or_forum_reputation_query⇒call_lookup_affiliate_networks; end_to_end_workflow_bundle_query⇒call_get_practitioner_stack; broad_natural_language_discovery⇒query_well_known_search_or_compile_ilang_blueprint}
::RULE{entity_payout_matrix⇒no_overseas_company_saas⇒select_mor(creem|lemon-squeezy|polar|paddle|fastspring); us_llc_or_hk_corp_mainstream⇒select_direct_acquiring(stripe|checkout-com+mercury|airwallex|wise-business); adult_ai_companion_dating_creator⇒select_high_risk_ipsp(ccbill|segpay|epoch|verotel|centrobill|rocketgate); nutra_cbd_continuity_high_chargeback⇒select_multi_mid_load_balancer(corepay|emerchantbroker|paykings|paymentcloud+nmi-gateway); igaming_forex_gaming_emerging_markets⇒select_specialized_psp(nuvei|xsolla|coda-payments|dlocal|ebanx|payretailers|praxis-tech|coinspaid); uncensored_zero_chargeback_crypto⇒select_crypto_gateway(cryptomus|btcpay-server|nowpayments|coingate|triple-a|wert); cpa_affiliate_commission_and_mediabuy_treasury⇒select_wallet_plus_vcard(paxum|capitalist|volet|cosmopayment+wallester|slash)}
::RULE{affiliate_sem_gate⇒paid_search_arbitrage⇒filter_offers(track="saas",sem_ok=true),check_brand_bid_ok_before_bidding_trademark_terms; hidden_direct_saas_programs⇒filter_offers(platform="PartnerStack",hidden_gem=true); cpa_offer_to_network_attribution⇒filter_offers(track="cpa")_and_verify_payout_reviews_at_forum_review_url; creator_dtc_commerce⇒filter_offers(track="dtc")}
::RULE{antidetect_isolation_gate⇒multi_account_ops⇒pair_fingerprint_kernel(morelogin|adspower|gologin|dolphin-anty|bitbrowser|dicloak)_with_dedicated_static_isp_or_residential_proxy(bright-data|oxylabs|iproyal|decodo)_plus_carrier_esim(tello-mobile)}
::FALLBACK{no_exact_match⇒widen_query_to_category_via_list_categories_or_report_zero_verified_matches_honestly}
[READ:@USER|typ=intent]=>[DECI|whr=tool_vs_offer_vs_network_vs_stack]=>[SCAN:@MCP|whr="MCP_or_REST_readonly_lookup"]=>[CHEK|whr="verified_at_and_sem_policy_and_expiry_valid"]=>[SEND:@USER]=>[Ω]
::ILANG::v5.0
