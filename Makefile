.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1181 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1181 demo
grafico:
	./bin/ara1181 grafico assets/grafico.svg
serve:
	./bin/ara1181 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1181 grafico /tmp/ara1181-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1181-grafico-check.svg
	./bin/ara1181 demo > /dev/null
	./bin/ara1181 guide exemplo/guia.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
